import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, Printer, QrCode } from 'lucide-react';
import { CHURCH_QR_CODE } from '../lib/storage';
import { sfxTap } from '../lib/audio';

export const PrintableChurchQR: React.FC<{
  onNotify?: (msg: string, tone?: 'ok' | 'warn') => void;
}> = ({ onNotify }) => {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(CHURCH_QR_CODE, {
      width: 360,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleDownload = () => {
    if (!dataUrl) return;
    sfxTap();
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `qr_asistencia_iglesia_${CHURCH_QR_CODE}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    onNotify?.('Imagen QR descargada en tu dispositivo.', 'ok');
  };

  const handlePrint = () => {
    sfxTap();
    window.print();
  };

  return (
    <section className="holo-panel-gold rounded-3xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-display text-base font-bold text-white">
          <QrCode className="w-5 h-5 text-amber-300" />
          Código QR Imprimible — Asistencia Iglesia
        </div>
        <span className="text-[11px] font-mono text-amber-200 bg-amber-500/15 border border-amber-300/35 px-2.5 py-0.5 rounded-lg">
          {CHURCH_QR_CODE}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">
        Imprime o guarda este código QR real para colocarlo en la entrada o en la escuelita dominical. Los niños solo pueden escanearlo los <strong>miércoles y domingos</strong> (1 vez al día) para ganar <strong>+3 estrellas extra</strong>.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="bg-white p-3 rounded-2xl border-4 border-amber-300/80 shadow-lg shrink-0">
          {dataUrl ? (
            <img
              src={dataUrl}
              alt={`Código QR ${CHURCH_QR_CODE}`}
              className="w-44 h-44 block"
            />
          ) : (
            <div className="w-44 h-44 flex items-center justify-center text-slate-500 text-xs">
              Generando QR...
            </div>
          )}
        </div>

        <div className="flex-1 space-y-2.5 w-full">
          <div className="rounded-xl holo-well p-3 text-xs text-slate-200 space-y-1">
            <div className="font-bold text-amber-200">Instrucciones de uso:</div>
            <p>1. Descarga el PNG o presiona Imprimir QR.</p>
            <p>2. En la pantalla principal, el niño toca “Asistencia Iglesia (QR)”.</p>
            <p>3. Si la cámara no está disponible, puede escribir el código manual: <strong className="font-mono text-cyan-200">{CHURCH_QR_CODE}</strong>.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleDownload}
              disabled={!dataUrl}
              className="min-h-[44px] px-4 rounded-xl holo-btn-gold text-xs font-bold inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              Descargar PNG
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[44px] px-4 rounded-xl holo-btn-cyan text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              Imprimir QR
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
