"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import Link from "next/link";

const PeraMap = () => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const routingControlRef = useRef(null);

  useEffect(() => {
    import('leaflet/dist/leaflet.css');
    import('leaflet-routing-machine/dist/leaflet-routing-machine.css');
    
    const loadLibraries = async () => {
      const L = (await import("leaflet")).default;
      const { default: L_Routing } = await import("leaflet-routing-machine");

      // Fix marker icons
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      });

      const blueIcon = new L.Icon({
        iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      });

      // Initialize map only if not already initialized
      if (!mapInstance.current && mapRef.current) {
        mapInstance.current = L.map(mapRef.current).setView([41.0315, 28.9753], 15);
        
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: 'Data by <a href="http://openstreetmap.org">OpenStreetMap</a>, under <a href="http://www.openstreetmap.org/copyright">ODbL</a>.',
          maxZoom: 18,
        }).addTo(mapInstance.current);

        // Define waypoints
        const waypoints = [
          L.latLng(41.0337, 28.9784),  // İngiliz
          L.latLng(41.0318, 28.9742),  // Japonya
          L.latLng(41.0307, 28.9739),  // İtalya
          L.latLng(41.0301, 28.9751),  // Amerika
          L.latLng(41.0289, 28.9763),  // Rusya
          L.latLng(41.0296, 28.9781),  // İsveç
          L.latLng(41.0310, 28.9790),  // Belçika
          L.latLng(41.0323, 28.9801),  // Almanya
          L.latLng(41.0320, 28.9771),  // Fransız
          L.latLng(41.0304, 28.9769)   // Hollanda
        ];

        // Marker data
        const markerData = [
          // İlk sıradaki İngiliz Konsolosluğu
          {
            position: [41.0337, 28.9784],
            popupContent: {
              title: "İngiliz Konsolosluğu",
              imgSrc: "/img/konsolosluklar/ingiliz.jpg",
              description:
                "İngiliz Konsolosluğu, Türkiye'deki İngiltere vatandaşlarına ve Türk vatandaşlarına İngiltere ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
          // İkinci sıradaki Japonya Sefaret Sarayı
          {
            position: [41.0318, 28.9742],
            popupContent: {
              title: "Japonya Sefaret Sarayı",
              imgSrc: "/img/konsolosluklar/japonya.jpg",
              description:
                "1904 yılında Pangilis Ailesi tarafından yaptırılan yapı, 1921'de Japonya tarafından elçilik olarak kullanılmaya başlanmıştır.",
            },
          },
          // Üçüncü sıradaki İtalya (Venedik) Sefaret Sarayı
          {
            position: [41.0307, 28.9739],
            popupContent: {
              title: "İtalya (Venedik) Sefaret Sarayı",
              imgSrc: "/img/konsolosluklar/italya.jpg",
              description:
                "Venedik Sarayı, 1695 yılında Testa Ailesi tarafından yaptırılmış, günümüzde İtalyan Başkonsolosluğu olarak kullanılan, neoklasik üslupta bir yapıdır.",
            },
          },
          // Dördüncü sıradaki Amerika Sefaret Sarayı (Palazzo Corpi)
          {
            position: [41.0301, 28.9751],
            popupContent: {
              title: "Amerika Sefaret Sarayı (Palazzo Corpi)",
              imgSrc: "/img/konsolosluklar/amerika.jpg",
              description:
                "Palazzo Corpi, 1882 yılında Giacomo Leoni tarafından Neorönesans üslubunda inşa edilmiştir. 1907'de Amerikan hükümeti tarafından satın alınmıştır.",
            },
          },
          // Beşinci sıradaki Rusya Konsolosluğu
          {
            position: [41.0289, 28.9763],
            popupContent: {
              title: "Rusya Konsolosluğu",
              imgSrc: "/img/konsolosluklar/rusya.jpg",
              description:
                "Rusya Konsolosluğu, Türkiye'deki Rusya vatandaşlarına ve Türk vatandaşlarına Rusya ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
          // Altıncı sıradaki İsveç Konsolosluğu
          {
            position: [41.0296, 28.9781],
            popupContent: {
              title: "İsveç Konsolosluğu",
              imgSrc: "/img/konsolosluklar/isvec.jpg",
              description:
                "İsveç Konsolosluğu, Türkiye'deki İsveç vatandaşlarına ve Türk vatandaşlarına İsveç ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
          // Yedinci sıradaki Belçika Sefaret Sarayı
          {
            position: [41.0310, 28.9790],
            popupContent: {
              title: "Belçika Sefaret Sarayı",
              imgSrc: "/img/konsolosluklar/belcika.jpg",
              description:
                "Belçika Sarayı, 19. yüzyıl sonlarında Kebeci Ailesi'nden satın alınmış, günümüzde Belçika İstanbul Başkonsolosluğu olarak kullanılmaktadır.",
            },
          },
          // Sekizinci sıradaki Almanya Konsolosluğu
          {
            position: [41.0323, 28.9801],
            popupContent: {
              title: "Almanya Konsolosluğu",
              imgSrc: "/img/konsolosluklar/almanya.jpg",
              description:
                "Almanya Konsolosluğu, Türkiye'deki Almanya vatandaşlarına ve Türk vatandaşlarına Almanya ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
          // Dokuzuncu sıradaki Fransız Konsolosluğu
          {
            position: [41.032, 28.9771],
            popupContent: {
              title: "Fransız Konsolosluğu",
              imgSrc: "/img/konsolosluklar/fransiz.jpg",
              description:
                "Fransız Konsolosluğu, Türkiye'deki Fransız vatandaşlarına ve Türk vatandaşlarına Fransa ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
          // Onuncu sıradaki Hollanda Konsolosluğu
          {
            position: [41.0304, 28.9769],
            popupContent: {
              title: "Hollanda Konsolosluğu",
              imgSrc: "/img/konsolosluklar/hollanda.jpg",
              description:
                "Hollanda Konsolosluğu, Türkiye'deki Hollanda vatandaşlarına ve Türk vatandaşlarına Hollanda ile ilgili konsolosluk hizmetleri sunar.",
            },
          },
        ];

        // Add markers
        markerData.forEach((data) => {
          const marker = L.marker(data.position, { icon: blueIcon }).addTo(mapInstance.current);
          const popup = L.popup({ maxWidth: "100%" });
          const popupContent = `
            <div style="width: 100%; height: 100%;">
              <h3>${data.popupContent.title}</h3>
              <img src="${data.popupContent.imgSrc}" alt="${data.popupContent.title}" style="width: 100%; height: auto; margin-bottom: 10px;">
              <p>${data.popupContent.description}</p>
            </div>
          `;
          popup.setContent(popupContent);
          marker.bindPopup(popup);
        });

        // Add routing control
        routingControlRef.current = L.Routing.control({
          router: L.Routing.osrmv1({
            serviceUrl: 'https://router.project-osrm.org/route/v1',
            profile: 'foot'
          }),
          waypoints: waypoints,
          routeWhileDragging: false,
          show: false,
          addWaypoints: false,
          draggableWaypoints: false,
          fitSelectedRoutes: true,
          lineOptions: {
            styles: [{
              color: 'blue',
              opacity: 0.6,
              weight: 5,
              dashArray: '10, 10',
              lineCap: 'round'
            }]
          },
          createMarker: function () { return null; }
        }).addTo(mapInstance.current);
      }
    };

    loadLibraries();

    // Cleanup function
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
      if (routingControlRef.current) {
        routingControlRef.current.remove();
        routingControlRef.current = null;
      }
    };
  }, []);

  return (
    <div className="relative">
      <div 
        ref={mapRef} 
        id="map" 
        style={{ height: "100vh", width: "100%" }} 
      />

      {/* Hide routing instructions */}
      <style jsx global>{`
        .leaflet-routing-container {
          display: none !important;
        }
      `}</style>
    </div>
  );
};

export default PeraMap;