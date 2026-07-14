export {};

declare global {
  interface Window {
    kakao: {
      maps: {
        load: (callback: () => void) => void;
        LatLng: new (lat: number, lng: number) => unknown;
        Map: new (
          container: HTMLElement,
          options: { center: unknown; level: number },
        ) => {
          setCenter: (coords: unknown) => void;
        };
        Marker: new (options: { map: unknown; position: unknown }) => unknown;
        CustomOverlay: new (options: {
          map?: unknown;
          position: unknown;
          yAnchor?: number;
          content: string;
        }) => { setMap: (map: unknown) => void };
        services: {
          Geocoder: new () => {
            addressSearch: (
              address: string,
              callback: (
                result: Array<{ x: string; y: string }>,
                status: string,
              ) => void,
            ) => void;
          };
          Status: { OK: string };
        };
      };
    };
  }
}
