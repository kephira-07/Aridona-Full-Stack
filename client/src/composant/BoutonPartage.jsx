import { useEffect, useRef, useState } from 'react';
import { Share2, MessageCircle, Copy, Check } from 'lucide-react';
import { toast } from 'react-toastify';

/**
 * Bouton de partage visible et réutilisable pour fiches bijoux et packs.
 * Supporte le partage natif mobile (navigator.share) avec repli menu WhatsApp / Copier le lien.
 */
export default function BoutonPartage({
  title,
  price,
  monnaie = 'FCFA',
  typeLabel = 'bijou',
  itemKey = '',
  variant = 'full',
  className = '',
}) {
  const [openKey, setOpenKey] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const containerRef = useRef(null);

  const activeKey = String(itemKey || title || 'item');
  const menuOuvert = openKey === activeKey;
  const lienCopie = copiedKey === activeKey;

  useEffect(() => {
    if (!menuOuvert) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenKey(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenKey(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOuvert]);

  const prixFormate = Number(price || 0).toLocaleString('fr-FR');
  const textePartage = `Découvre ce ${typeLabel} sur Aridona Bijoux : ${title || ''} (${prixFormate} ${monnaie})`;

  const copierLien = async (e) => {
    e.stopPropagation();
    const url = window.location.href;
    const keySnapshot = activeKey;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setCopiedKey(keySnapshot);
      toast.success('Lien copié !');
      setTimeout(() => setCopiedKey((prev) => (prev === keySnapshot ? null : prev)), 2500);
    } catch {
      toast.error('Impossible de copier le lien.');
    }
    setOpenKey(null);
  };

  const partagerSurWhatsapp = (e) => {
    e.stopPropagation();
    const texte = `${textePartage}\n${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(texte)}`, '_blank', 'noopener,noreferrer');
    setOpenKey(null);
  };

  const handlePartager = async (e) => {
    e.stopPropagation();
    if (!title) return;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          text: textePartage,
          url: window.location.href,
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    setOpenKey((prev) => (prev === activeKey ? null : activeKey));
  };

  const isFloating = variant === 'floating';
  const isRoundedFull = className.includes('rounded-full');

  const buttonClasses = isFloating
    ? `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border shadow-md backdrop-blur-sm transition-colors text-xs font-semibold tracking-wide cursor-pointer ${
        lienCopie
          ? 'bg-emerald-700 text-white border-emerald-500'
          : 'bg-stone-900/90 text-white border-amber-400/50 hover:bg-amber-900'
      }`
    : `w-full flex items-center justify-center gap-2.5 py-3.5 px-4 border-2 transition-colors text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer ${
        isRoundedFull ? 'rounded-full ' : 'rounded-none '
      }${
        lienCopie
          ? 'border-emerald-700 bg-emerald-50 text-emerald-800'
          : 'border-amber-800/80 bg-amber-50 text-amber-950 hover:bg-amber-100'
      }`;

  return (
    <div ref={containerRef} className={isFloating ? `relative ${className}` : `relative w-full ${className}`}>
      <button
        type="button"
        onClick={handlePartager}
        aria-label={`Partager ce ${typeLabel}`}
        aria-expanded={menuOuvert}
        className={buttonClasses}
      >
        {lienCopie ? (
          <>
            <Check size={15} />
            <span>Lien copié !</span>
          </>
        ) : (
          <>
            <Share2 size={15} />
            <span>{isFloating ? 'Partager' : `Partager ce ${typeLabel}`}</span>
          </>
        )}
      </button>

      {menuOuvert && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute mt-2 rounded-xl border border-stone-200 bg-white shadow-xl py-1.5 z-40 ${
            isFloating ? 'right-0 w-56' : 'left-0 right-0 sm:left-auto sm:w-64'
          }`}
        >
          <button
            type="button"
            onClick={partagerSurWhatsapp}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-medium text-stone-700 hover:bg-emerald-50 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <MessageCircle size={15} className="text-emerald-700 shrink-0" />
            <span>Partager sur WhatsApp</span>
          </button>
          <button
            type="button"
            onClick={copierLien}
            className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-medium text-stone-700 hover:bg-stone-50 hover:text-stone-900 transition-colors cursor-pointer"
          >
            <Copy size={15} className="text-stone-500 shrink-0" />
            <span>Copier le lien</span>
          </button>
        </div>
      )}
    </div>
  );
}
