"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import Link from "next/link";

const PeraMap = () => {
  useEffect(() => {
    const loadLibraries = async () => {
      // Leaflet'i yükle
      const L = (await import("leaflet")).default;

      // Marker ikonlarını düzelt
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
      });

      // Özel marker ikonu oluştur
      const blueIcon = new L.Icon({
        iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
      });

      // Harita zaten oluşturulmuşsa yeniden oluşturma
      if (L.DomUtil.get("map") !== null) {
        L.DomUtil.get("map")._leaflet_id = null;
      }

      // Haritayı oluştur
      const map = L.map("map").setView([41.0315, 28.9753], 15);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          'Data by <a href="http://openstreetmap.org">OpenStreetMap</a>, under <a href="http://www.openstreetmap.org/copyright">ODbL</a>.',
        maxZoom: 18,
      }).addTo(map);

      // Marker verileri
      const markerData = [
        {
          position: [41.0337, 28.9784],
          popupContent: {
            title: "İngiliz Konsolosluğu",
            imgSrc: "/img/konsolosluklar/ingiliz.jpg",
            description:
              "İngiliz Konsolosluğu, Türkiye'deki İngiltere vatandaşlarına ve Türk vatandaşlarına İngiltere ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
        {
          position: [41.032, 28.9771],
          popupContent: {
            title: "Fransız Konsolosluğu",
            imgSrc: "/img/konsolosluklar/fransiz.jpg",
            description:
              "Fransız Konsolosluğu, Türkiye'deki Fransız vatandaşlarına ve Türk vatandaşlarına Fransa ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
        {
          position: [41.0304, 28.9769],
          popupContent: {
            title: "Hollanda Konsolosluğu",
            imgSrc: "/img/konsolosluklar/hollanda.jpg",
            description:
              "Hollanda Konsolosluğu, Türkiye'deki Hollanda vatandaşlarına ve Türk vatandaşlarına Hollanda ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
        {
          position: [41.0289, 28.9763],
          popupContent: {
            title: "Rusya Konsolosluğu",
            imgSrc: "/img/konsolosluklar/rusya.jpg",
            description:
              "Rusya Konsolosluğu, Türkiye'deki Rusya vatandaşlarına ve Türk vatandaşlarına Rusya ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
        {
          position: [41.0296, 28.9781],
          popupContent: {
            title: "İsveç Konsolosluğu",
            imgSrc: "/img/konsolosluklar/isvec.jpg",
            description:
              "İsveç Konsolosluğu, Türkiye'deki İsveç vatandaşlarına ve Türk vatandaşlarına İsveç ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
        {
          position: [41.0323, 28.9801],
          popupContent: {
            title: "Almanya Konsolosluğu",
            imgSrc: "/img/konsolosluklar/almanya.jpg",
            description:
              "Almanya Konsolosluğu, Türkiye'deki Almanya vatandaşlarına ve Türk vatandaşlarına Almanya ile ilgili konsolosluk hizmetleri sunan bir diplomatik misyondur. Burada vize başvuruları yapılabilir, pasaport işlemleri gerçekleştirilebilir ve diğer konsolosluk hizmetlerinden faydalanılabilir.",
          },
        },
      ];

      // Marker'ları ekle
      markerData.forEach((data) => {
        const marker = L.marker(data.position, { icon: blueIcon }).addTo(map);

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

      // Yürüyüş rotasını ekle
      const routeCoordinates = [
        [41.0337, 28.9784],
        [41.032, 28.9771],
        [41.0304, 28.9769],
        [41.0289, 28.9763],
        [41.0296, 28.9781],
        [41.0323, 28.9801],
      ];

      // Kesikli çizgi stili için özel bir polyline oluştur
      const route = L.polyline(routeCoordinates, {
        color: 'blue',
        weight: 4,
        opacity: 0.5,
        dashArray: '10, 10', // Kesikli çizgi efekti
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);
    };

    loadLibraries();
  }, []);

  return (
    <div className="relative">
      <div
        id="map"
        style={{
          height: "100vh",
          width: "100%",
        }}
      />
    </div>
  );
};

export default PeraMap;
