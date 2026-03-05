import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { ListCard } from "./ListCard";

import partidou from "./assets/u.jpeg";
import ciudadana from "./assets/fuerza-ciudadana.png";
import democ from "./assets/democ.png";
import pacto from "./assets/pacto.png";
import conservador from "./assets/c.jpeg";
import oxigeno from "./assets/oxigeno.png";
import patriotas from "./assets/patriotas.png";
import porcolombia from "./assets/con-toda-por-colombia.png";
import cambioR from "./assets/cambio-radical.png";
import verde from "./assets/verde.png";
import creemos from "./assets/creemos.png";
import salvacion from "./assets/salvacion-nacional.png";
import segura from "./assets/colombia-segura.png";
import nuevoLiberalismo from "./assets/nuevo-liberalismo.jpeg";
import frente from "./assets/frente.jpeg";
import liberal from "./assets/Liberal.png";

const TARGET_LIST_ID = "frente_amplio_unitario";
const TARGET_NUMBER = "3";

const BALLOT = {
  title: "VOTO PARA SENADO DE LA REPÚBLICA",
  subtitle: "CIRCUNSCRIPCIÓN NACIONAL",
  date: "8 DE MARZO DE 2026",
  rule: "MARCAR MÁS DE UNA LISTA ANULA EL VOTO",
};

// (tu LISTS igual que lo tienes)
const LISTS = [
  {
    id: "u",
    name: "PARTIDO DE LA UNIÓN POR LA GENTE - PARTIDO DE LA U",
    preferente: true,
    numbers: Array.from({ length: 100 }, (_, i) => String(i + 1)),
    logo: partidou,
  },
  {
    id: "fuerza_ciudadana",
    name: "COALICIÓN FUERZA CIUDADANA",
    preferente: true,
    numbers: [
      "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12",
      "13", "14", "15", "16", "17", "18", "19", "20",
      "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36",
      "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60",
      "61", "62", "63", "64", "85", "100"
    ],
    logo: ciudadana,
  },
  { id: "centro_democratico", name: "PARTIDO CENTRO DEMOCRÁTICO", preferente: false, numbers: [], logo: democ },
  { id: "pacto_historico", name: "PACTO HISTÓRICO SENADO", preferente: false, numbers: [], logo: pacto },
  {
    id: "conservador",
    name: "PARTIDO CONSERVADOR COLOMBIANO",
    preferente: true,
    numbers: [
      "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12",
      "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24",
      "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36",
      "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48",
      "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60",
      "62", "63", "64", "65", "66", "67", "68", "69", "70",
      "72", "73", "74", "75", "76", "77", "78", "79", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100"
    ],
    logo: conservador,
  },
  { id: "oxigeno", name: "PARTIDO POLÍTICO OXÍGENO", preferente: false, numbers: [], logo: oxigeno },
  { id: "patriotas", name: "PATRIOTAS", preferente: false, numbers: [], logo: patriotas },
  { id: "oviedo", name: "LA LISTA DE OVIEDO - CON TODA POR COLOMBIA", preferente: false, numbers: [], logo: porcolombia },
  {
    id: "cambio_radical_alma",
    name: "COALICIÓN CAMBIO RADICAL - ALMA",
    preferente: true,
    numbers: Array.from({ length: 100 }, (_, i) => String(i + 1)),
    logo: cambioR,
  },
  {
    id: "alianza_por_colombia",
    name: "ALIANZA POR COLOMBIA",
    preferente: true,
    numbers: [
      "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13",
      "14", "15", "16",
      "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36",
      "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49",
      "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60", "61",
      "62", "63", "64", "65", "66", "67", "68", "69", "70", "71", "72", "73",
      "74", "75", "76", "77", "78", "79", "80", "81", "82", "83", "84", "85",
      "86", "87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99"
    ],
    logo: verde,
  },
  {
    id: "creemos",
    name: "CREEMOS",
    preferente: true,
    numbers: ["1", "2", "3", "5", "6", "7", "8", "9", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23"],
    logo: creemos,
  },
  {
    id: "salvacion_nacional",
    name: "MOVIMIENTO SALVACIÓN NACIONAL",
    preferente: true,
    numbers: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "20", "21", "22", "23", "24", "25", "26", "28", "30", "31", "32", "33", "34", "36", "38", "40", "41", "44", "49", "50", "55", "60", "70", "72", "77", "80", "85", "88", "90", "99", "100"],
    logo: salvacion,
  },
  { id: "colombia_segura_prospera", name: "COLOMBIA SEGURA Y PRÓSPERA", preferente: false, numbers: [], logo: segura },
  {
    id: "ahora_colombia",
    name: "AHORA COLOMBIA",
    preferente: true,
    numbers: [
      "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12",
      "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24",
      "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36",
      "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48",
      "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60",
      "61", "62", "63", "64", "65", "66", "67", "68", "69", "70", "71", "72",
      "73", "74", "75", "76", "77", "78", "79", "80", "81", "82", "83", "84",
      "85", "86", "87", "88",
      "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100"
    ],
    logo: nuevoLiberalismo,
  },
  {
    id: "frente_amplio_unitario",
    name: "FRENTE AMPLIO UNITARIO",
    preferente: true,
    numbers: Array.from({ length: 100 }, (_, i) => String(i + 1)),
    logo: frente,
  },
  { id: "liberal", name: "PARTIDO LIBERAL COLOMBIANO", preferente: true, numbers: Array.from({ length: 100 }, (_, i) => String(i + 1)), logo: liberal },
  { id: "blank", isBlank: true, name: "VOTO EN BLANCO", preferente: false, numbers: [], logo: null },
];

const EMPTY_SLOT = { id: "empty_slot", isEmpty: true, name: "", preferente: false, numbers: [], logo: null };

export default function App() {
  const [showGuide] = useState(true);

  const [markedLogo, setMarkedLogo] = useState(false);
  const [marked3, setMarked3] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const resetTimer = useRef(null);

  const items = [...LISTS, EMPTY_SLOT];

  function showToast(type, text, ms = 2200) {
    setToast({ type, text });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), ms);
  }

  function clearBoard() {
    setMarkedLogo(false);
    setMarked3(false);
  }

  function maybeFinish() {
    if (markedLogo && marked3) {
      confetti({ particleCount: 55, spread: 70, origin: { y: 0.7 } });

      // ✅ limpia después de un tiempo
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => {
        clearBoard();
      }, 1600);
    }
  }

  function onLogoClick(listId) {
    // ✅ solo Frente Amplio
    if (listId !== TARGET_LIST_ID) {
      showToast("error", "Debes seleccionar Frente Amplio 3.");
      return;
    }

    // toggle
    setMarkedLogo((v) => !v);
  }

  function onNumberClick(listId, number) {
    // ✅ solo número 3 DEL Frente Amplio
    if (listId !== TARGET_LIST_ID || String(number) !== TARGET_NUMBER) {
      showToast("error", "Debes seleccionar Frente Amplio 3.");
      return;
    }

    // toggle
    setMarked3((v) => !v);
  }

  useEffect(() => {
    // cuando cualquiera cambia, verifica si ya completó
    if (markedLogo && marked3) {
      maybeFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markedLogo, marked3]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral-100 p-4">
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div
            className={[
              "tarjeton-toast px-5 py-3 shadow-2xl border font-extrabold uppercase text-sm",
              toast.type === "error"
                ? "bg-black text-white border-white/20"
                : "bg-white text-black border-black",
            ].join(" ")}
          >
            {toast.type === "error" ? "⚠ " : "✅ "}
            {toast.text}
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          {/* Encabezado */}
          <div className="text-center">
            <div className="text-sm font-semibold">{BALLOT.title}</div>
            <div className="text-xs text-black/70">{BALLOT.subtitle}</div>
            <div className="text-xs text-black/60 mt-1">{BALLOT.date}</div>

            <div className="mt-3 text-center text-red-600 font-extrabold uppercase text-sm">
              {BALLOT.rule}
            </div>
          </div>

          {/* Tarjetón */}
          <div className="mt-4 tarjeton-scroll">
            <div className="tarjeton-watermark">
              <div className="tc-board">
                {items.map((item) => {
                  const isTarget = item?.id === TARGET_LIST_ID;

                  return (
                    <ListCard
                      key={item.id}
                      item={item}
                      logoMarked={isTarget && markedLogo}
                      numberMarked={isTarget && marked3}
                      onLogoClick={onLogoClick}
                      onNumberClick={onNumberClick}
                      showGuide={isTarget ? showGuide : false}
                      guideStepLabel="#3↓"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}