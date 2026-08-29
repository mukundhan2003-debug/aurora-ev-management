import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

const DEFAULT_CENTER = {
  lat: 13.0827,
  lng: 80.2707,
};

const GOOGLE_SCRIPT_ID = "aurora-google-maps-script";

const GoogleMap = forwardRef(function GoogleMap(
  {
    searchQuery = "",
    focusLocation = null,
    onPlacesChange,
    onPlaceSelect,
    onMapReady,
  },
  ref
) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const placesRef = useRef([]);
  const infoWindowRef = useRef(null);

  const initializedRef = useRef(false);

  const [mapReady, setMapReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  /* =====================================================
     CLEAR MARKERS
  ===================================================== */

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => {
      marker.map = null;
    });

    markersRef.current = [];
  };

  /* =====================================================
     MARKER DESIGN
  ===================================================== */

  const createMarkerContent = (selected = false) => {
    const element = document.createElement("div");

    element.className = selected
      ? "aurora-map-marker selected"
      : "aurora-map-marker";

    element.innerHTML = `
      <div class="aurora-marker-pulse"></div>

      <div class="aurora-marker-core">
        <span>⚡</span>
      </div>
    `;

    return element;
  };

  /* =====================================================
     NORMALIZE GOOGLE PLACE
  ===================================================== */

  const normalizePlace = (place) => {
    let connectorCount = 0;
    let maxChargingRate = 0;
    let connectorTypes = [];

    if (place.evChargeOptions) {
      connectorCount =
        Number(place.evChargeOptions.connectorCount) || 0;

      const aggregations =
        place.evChargeOptions.connectorAggregations || [];

      aggregations.forEach((item) => {
        if (item.maxChargeRateKw) {
          maxChargingRate = Math.max(
            maxChargingRate,
            Number(item.maxChargeRateKw)
          );
        }

        if (item.type) {
          connectorTypes.push(item.type);
        }
      });
    }

    return {
      id: place.id,

      name:
        place.displayName || "EV Charging Station",

      address:
        place.formattedAddress ||
        "Address unavailable",

      location: place.location
        ? {
            lat: place.location.lat(),
            lng: place.location.lng(),
          }
        : null,

      rating:
        typeof place.rating === "number"
          ? place.rating
          : null,

      ratingCount:
        Number(place.userRatingCount) || 0,

      connectorCount,

      maxChargingRate,

      connectorTypes: [
        ...new Set(connectorTypes),
      ],

      mapsUrl:
        place.googleMapsURI || "",

      phone:
        place.nationalPhoneNumber ||
        place.internationalPhoneNumber ||
        "",

      businessStatus:
        place.businessStatus || "",

      rawPlace: place,
    };
  };

  /* =====================================================
     SELECT PLACE
  ===================================================== */

  const selectPlace = (
    placeData,
    marker = null
  ) => {
    markersRef.current.forEach((currentMarker) => {
      if (currentMarker.content) {
        currentMarker.content.classList.remove(
          "selected"
        );
      }
    });

    if (marker?.content) {
      marker.content.classList.add("selected");
    }

    if (
      mapRef.current &&
      placeData.location
    ) {
      mapRef.current.panTo(
        placeData.location
      );

      mapRef.current.setZoom(16);
    }

    if (
      infoWindowRef.current &&
      marker
    ) {
      const rating = placeData.rating
        ? `⭐ ${placeData.rating.toFixed(1)}`
        : "No rating";

      const connectors =
        placeData.connectorCount > 0
          ? `${placeData.connectorCount} connectors`
          : "Connector data unavailable";

      const content = `
        <div class="aurora-info-window">
          <strong>
            ${escapeHtml(placeData.name)}
          </strong>

          <span>
            ${escapeHtml(placeData.address)}
          </span>

          <div class="aurora-info-meta">
            <b>${rating}</b>
            <b>${connectors}</b>
          </div>
        </div>
      `;

      infoWindowRef.current.setContent(
        content
      );

      infoWindowRef.current.open({
        map: mapRef.current,
        anchor: marker,
        shouldFocus: false,
      });
    }

    if (onPlaceSelect) {
      onPlaceSelect(placeData);
    }
  };

  /* =====================================================
     ADD PLACES TO MAP
  ===================================================== */

  const addPlacesToMap = async (places) => {
    if (!mapRef.current) {
      return;
    }

    const {
      AdvancedMarkerElement,
    } = await window.google.maps.importLibrary(
      "marker"
    );

    const {
      LatLngBounds,
    } = await window.google.maps.importLibrary(
      "core"
    );

    clearMarkers();

    placesRef.current = places;

    const normalizedPlaces = [];

    const bounds = new LatLngBounds();

    places.forEach((place) => {
      if (!place.location) {
        return;
      }

      const data =
        normalizePlace(place);

      normalizedPlaces.push(data);

      const markerContent =
        createMarkerContent(false);

      const marker =
        new AdvancedMarkerElement({
          map: mapRef.current,

          position:
            place.location,

          title:
            place.displayName ||
            "EV Charging Station",

          content:
            markerContent,

          gmpClickable: true,
        });

      marker.addListener(
        "gmp-click",
        () => {
          selectPlace(
            data,
            marker
          );
        }
      );

      markersRef.current.push(
        marker
      );

      bounds.extend(
        place.location
      );
    });

    if (normalizedPlaces.length > 0) {
      mapRef.current.fitBounds(
        bounds
      );

      if (
        normalizedPlaces.length ===
        1
      ) {
        mapRef.current.setZoom(
          16
        );
      }
    }

    if (onPlacesChange) {
      onPlacesChange(
        normalizedPlaces
      );
    }
  };

  /* =====================================================
     SEARCH NEARBY EV STATIONS
  ===================================================== */

  const searchNearbyStations =
    async (
      centerOverride = null
    ) => {
      if (
        !mapRef.current ||
        !window.google
      ) {
        return;
      }

      try {
        setLoading(true);
        setError("");

        const {
          Place,
          SearchNearbyRankPreference,
        } =
          await window.google.maps.importLibrary(
            "places"
          );

        const center =
          centerOverride ||
          mapRef.current.getCenter();

        const request = {
          fields: [
            "displayName",
            "location",
            "formattedAddress",
            "googleMapsURI",
            "rating",
            "userRatingCount",
            "evChargeOptions",
            "businessStatus",
            "nationalPhoneNumber",
          ],

          includedPrimaryTypes: [
            "electric_vehicle_charging_station",
          ],

          locationRestriction: {
            center,
            radius: 25000,
          },

          maxResultCount: 20,

          rankPreference:
            SearchNearbyRankPreference.DISTANCE,

          language: "en-US",

          region: "IN",
        };

        const {
          places,
        } =
          await Place.searchNearby(
            request
          );

        await addPlacesToMap(
          places || []
        );
      } catch (err) {
        console.error(
          "Nearby EV search:",
          err
        );

        setError(
          "Unable to load EV stations. Check Google Maps and Places API."
        );
      } finally {
        setLoading(false);
      }
    };

  /* =====================================================
     SEARCH BY CITY / TEXT
  ===================================================== */

  const searchText = async (
    query
  ) => {
    if (
      !mapRef.current ||
      !window.google ||
      !query.trim()
    ) {
      return;
    }

    try {
      setLoading(true);
      setError("");

      const {
        Place,
      } =
        await window.google.maps.importLibrary(
          "places"
        );

      const request = {
        textQuery: query,

        fields: [
          "displayName",
          "location",
          "formattedAddress",
          "googleMapsURI",
          "rating",
          "userRatingCount",
          "evChargeOptions",
          "businessStatus",
          "nationalPhoneNumber",
        ],

        includedType:
          "electric_vehicle_charging_station",

        useStrictTypeFiltering:
          true,

        locationBias:
          mapRef.current.getCenter(),

        language: "en-US",

        region: "IN",

        maxResultCount: 20,
      };

      const {
        places,
      } =
        await Place.searchByText(
          request
        );

      await addPlacesToMap(
        places || []
      );
    } catch (err) {
      console.error(
        "EV text search:",
        err
      );

      setError(
        "EV station search failed."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     FOCUS CITY / STATION
  ===================================================== */

  const focusMapLocation =
    async (location) => {
      if (
        !mapRef.current ||
        !location
      ) {
        return;
      }

      const position = {
        lat: Number(
          location.lat
        ),
        lng: Number(
          location.lng
        ),
      };

      mapRef.current.panTo(
        position
      );

      mapRef.current.setZoom(
        location.zoom || 14
      );

      await searchNearbyStations(
        position
      );
    };

  /* =====================================================
     RANDOM REAL STATION
  ===================================================== */

  const randomStation =
    () => {
      if (
        placesRef.current.length ===
        0
      ) {
        return null;
      }

      const index =
        Math.floor(
          Math.random() *
            placesRef.current.length
        );

      const place =
        placesRef.current[index];

      const marker =
        markersRef.current[index];

      const data =
        normalizePlace(place);

      selectPlace(
        data,
        marker
      );

      return data;
    };

  /* =====================================================
     USER LOCATION
  ===================================================== */

  const useMyLocation =
    () => {
      if (
        !navigator.geolocation
      ) {
        setError(
          "Geolocation is not supported by this browser."
        );

        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const location = {
            lat:
              position.coords.latitude,

            lng:
              position.coords.longitude,
          };

          await focusMapLocation(
            location
          );
        },

        () => {
          setError(
            "Location permission was not granted."
          );
        },

        {
          enableHighAccuracy: true,

          timeout: 10000,

          maximumAge: 60000,
        }
      );
    };

  /* =====================================================
     REFRESH
  ===================================================== */

  const refresh =
    () => {
      if (
        searchQuery.trim()
      ) {
        searchText(
          searchQuery
        );
      } else {
        searchNearbyStations();
      }
    };

  /* =====================================================
     EXPOSE FUNCTIONS
  ===================================================== */

  useImperativeHandle(
    ref,
    () => ({
      searchNearby:
        searchNearbyStations,

      searchText,

      randomStation,

      useMyLocation,

      refresh,

      focusLocation:
        focusMapLocation,

      getMap: () =>
        mapRef.current,

      getPlaces: () =>
        placesRef.current,
    })
  );

  /* =====================================================
     LOAD GOOGLE MAP
  ===================================================== */

  useEffect(() => {
    if (
      initializedRef.current
    ) {
      return;
    }

    initializedRef.current =
      true;

    if (!apiKey) {
      setLoading(false);

      setError(
        "Google Maps API key is missing. Add VITE_GOOGLE_MAPS_API_KEY to .env.local."
      );

      return;
    }

    const initializeMap =
      async () => {
        try {
          setLoading(true);

          await loadGoogleMaps(
            apiKey
          );

          const {
            Map,
            InfoWindow,
          } =
            await window.google.maps.importLibrary(
              "maps"
            );

          const map =
            new Map(
              mapContainerRef.current,
              {
                center:
                  DEFAULT_CENTER,

                zoom: 12,

                mapId:
                  "DEMO_MAP_ID",

                mapTypeControl:
                  false,

                streetViewControl:
                  false,

                fullscreenControl:
                  false,

                zoomControl:
                  false,

                clickableIcons:
                  true,

                gestureHandling:
                  "greedy",
              }
            );

          mapRef.current =
            map;

          infoWindowRef.current =
            new InfoWindow();

          setMapReady(true);
          setLoading(false);

          if (onMapReady) {
            onMapReady(map);
          }

          setTimeout(() => {
            searchNearbyStations();
          }, 500);
        } catch (err) {
          console.error(err);

          setLoading(false);

          setError(
            "Google Maps could not be loaded. Check your API key and APIs."
          );
        }
      };

    initializeMap();
  }, [apiKey]);

  /* =====================================================
     FOCUS WHEN USER CLICKS VIEW STATION
  ===================================================== */

  useEffect(() => {
    if (
      !mapReady ||
      !focusLocation
    ) {
      return;
    }

    focusMapLocation(
      focusLocation
    );
  }, [
    mapReady,
    focusLocation,
  ]);

  /* =====================================================
     SEARCH WHEN USER TYPES
  ===================================================== */

  useEffect(() => {
    if (!mapReady) {
      return;
    }

    if (
      !searchQuery.trim()
    ) {
      return;
    }

    const timer =
      setTimeout(() => {
        searchText(
          searchQuery
        );
      }, 700);

    return () =>
      clearTimeout(timer);
  }, [
    searchQuery,
    mapReady,
  ]);

  return (
    <div className="google-map-wrapper">
      <div
        ref={mapContainerRef}
        className="google-map-container"
      />

      <div className="google-map-overlay-top">
        <div className="map-live-badge">
          <span></span>

          REAL GOOGLE MAPS
        </div>

        <div className="map-control-group">
          <button
            type="button"
            className="map-control-button"
            onClick={refresh}
            title="Refresh"
          >
            ↻
          </button>

          <button
            type="button"
            className="map-control-button"
            onClick={
              useMyLocation
            }
            title="My Location"
          >
            ⌖
          </button>
        </div>
      </div>

      <div className="google-map-overlay-bottom">
        <button
          type="button"
          className="map-action-button"
          onClick={
            randomStation
          }
          disabled={
            placesRef.current
              .length === 0
          }
        >
          🎲 Random Station
        </button>

        <button
          type="button"
          className="map-action-button"
          onClick={() =>
            searchNearbyStations()
          }
        >
          ⚡ Nearby EV
        </button>
      </div>

      {loading && (
        <div className="map-loading">
          <div className="map-spinner"></div>

          <span>
            Finding real EV stations...
          </span>
        </div>
      )}

      {!loading && error && (
        <div className="map-error">
          <strong>
            Google Maps issue
          </strong>

          <span>
            {error}
          </span>
        </div>
      )}
    </div>
  );
});

/* =====================================================
   GOOGLE MAPS SCRIPT
===================================================== */

function loadGoogleMaps(
  apiKey
) {
  return new Promise(
    (resolve, reject) => {
      if (
        window.google?.maps
      ) {
        resolve();
        return;
      }

      const existing =
        document.getElementById(
          GOOGLE_SCRIPT_ID
        );

      if (existing) {
        existing.addEventListener(
          "load",
          resolve
        );

        existing.addEventListener(
          "error",
          reject
        );

        return;
      }

      const script =
        document.createElement(
          "script"
        );

      script.id =
        GOOGLE_SCRIPT_ID;

      script.src =
        "https://maps.googleapis.com/maps/api/js" +
        `?key=${encodeURIComponent(
          apiKey
        )}` +
        "&loading=async" +
        "&v=weekly";

      script.async = true;
      script.defer = true;

      script.onload =
        resolve;

      script.onerror =
        reject;

      document.head.appendChild(
        script
      );
    }
  );
}

/* =====================================================
   HTML SAFETY
===================================================== */

function escapeHtml(
  value = ""
) {
  return String(value)
    .replaceAll(
      "&",
      "&amp;"
    )
    .replaceAll(
      "<",
      "&lt;"
    )
    .replaceAll(
      ">",
      "&gt;"
    )
    .replaceAll(
      '"',
      "&quot;"
    )
    .replaceAll(
      "'",
      "&#039;"
    );
}

export default GoogleMap;