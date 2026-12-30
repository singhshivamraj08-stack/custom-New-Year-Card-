import { Check, Copy, MessageCircle, Printer } from 'lucide-react';
import {
  CARD_THEMES,
  type CardState,
  type CardThemeId,
} from '../data/cardContent';

interface CardEditorProps {
  card: CardState;
  copiedState: 'link' | 'whatsapp' | null;
  onChangeCard: (patch: Partial<CardState>) => void;
  onCopyLink: () => void;
  onCopyWhatsApp: () => void;
  onPrint: () => void;
}

export function CardEditor({
  card,
  copiedState,
  onChangeCard,
  onCopyLink,
  onCopyWhatsApp,
  onPrint,
}: CardEditorProps) {
  return (
    <section
      id="personalize"
      className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-20 pb-20 no-print"
      aria-labelledby="personalize-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D4A853]/20">
        <div>
          <p className="text-xs text-[#E5C178] tracking-wide mb-2">Personalize Your Greeting</p>
          <h2
            id="personalize-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-[#FBF6EE] text-balance"
          >
            Edit Name & Message
          </h2>
        </div>
        <p className="text-sm text-[#BDA99B] max-w-sm">
          Changes update the greeting card instantly. Copy the link to share your personal wish on WhatsApp or anywhere.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Column: Editable Name, Message & Presets */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="recipient-input"
                className="block text-xs font-medium text-[#E7D8C9] mb-2"
              >
                Recipient Name (To)
              </label>
              <input
                id="recipient-input"
                type="text"
                maxLength={48}
                value={card.recipient}
                onChange={(e) => onChangeCard({ recipient: e.target.value })}
                placeholder="e.g., Priya, Maa & Papa"
                className="w-full rounded-lg border border-[#D4A853]/25 bg-[#1D1620] px-4 py-2.5 text-sm text-[#FBF6EE] placeholder:text-[#8E7B70] focus:border-[#D4A853] focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="sender-input"
                className="block text-xs font-medium text-[#E7D8C9] mb-2"
              >
                Sender Name (From)
              </label>
              <input
                id="sender-input"
                type="text"
                maxLength={48}
                value={card.sender}
                onChange={(e) => onChangeCard({ sender: e.target.value })}
                placeholder="e.g., Shivam, The Cake Delight"
                className="w-full rounded-lg border border-[#D4A853]/25 bg-[#1D1620] px-4 py-2.5 text-sm text-[#FBF6EE] placeholder:text-[#8E7B70] focus:border-[#D4A853] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="cover-note-input"
              className="block text-xs font-medium text-[#E7D8C9] mb-2"
            >
              Envelope Cover Line
            </label>
            <input
              id="cover-note-input"
              type="text"
              maxLength={42}
              value={card.coverNote}
              onChange={(e) => onChangeCard({ coverNote: e.target.value })}
              placeholder="e.g., Naya Saal Mubarak"
              className="w-full rounded-lg border border-[#D4A853]/25 bg-[#1D1620] px-4 py-2.5 text-sm text-[#FBF6EE] placeholder:text-[#8E7B70] focus:border-[#D4A853] focus:outline-none transition-colors"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label
                htmlFor="message-input"
                className="block text-xs font-medium text-[#E7D8C9]"
              >
                New Year Message
              </label>
              <span className="text-xs text-[#9C877A] tabular-nums">
                {card.message.length}/400
              </span>
            </div>
            <textarea
              id="message-input"
              rows={5}
              maxLength={400}
              value={card.message}
              onChange={(e) => onChangeCard({ message: e.target.value })}
              placeholder="Write your heartfelt New Year wish..."
              className="w-full rounded-lg border border-[#D4A853]/25 bg-[#1D1620] px-4 py-3 text-sm leading-relaxed text-[#FBF6EE] placeholder:text-[#8E7B70] focus:border-[#D4A853] focus:outline-none transition-colors resize-y"
            />
          </div>
        </div>

        {/* Right Column: Card Paper Theme & Share Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div className="space-y-8">
            <div>
              <p className="text-xs font-medium text-[#E7D8C9] mb-3">Card Paper Style</p>
              <div className="grid grid-cols-3 gap-3">
                {(Object.keys(CARD_THEMES) as CardThemeId[]).map((id) => {
                  const t = CARD_THEMES[id];
                  const active = card.theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeCard({ theme: id })}
                      className={`flex flex-col items-center gap-2 p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D4A853] bg-[#241B27]'
                          : 'border-[#D4A853]/20 bg-[#1A131D] hover:border-[#D4A853]/50'
                      }`}
                    >
                      <span
                        className="w-9 h-9 rounded-full border border-[#D4A853]/45"
                        style={{ backgroundColor: t.swatch }}
                      />
                      <span className="text-xs text-[#E8DACB] whitespace-nowrap">{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#D4A853]/20 bg-[#1A131D]/70 p-5">
              <p className="text-xs text-[#E5C178] tracking-wide mb-1.5">How sharing works</p>
              <p className="text-sm text-[#CDBBAC] leading-relaxed">
                When someone opens your copied link, they receive the sealed envelope addressed to them. Tapping the gold wax seal opens the card with fireworks and plays The Cake Delight song.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#D4A853]/20">
            <p className="text-xs font-medium text-[#E7D8C9] mb-3">Send & Save</p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onCopyLink}
                className="w-full px-4 py-3 rounded-lg bg-[#D4A853] text-[#141016] text-sm font-semibold hover:bg-[#E5C178] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                {copiedState === 'link' ? (
                  <>
                    <Check className="w-4 h-4" />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Shareable Link
                  </>
                )}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onCopyWhatsApp}
                  className="px-3.5 py-2.5 rounded-lg border border-[#D4A853]/30 bg-[#1D1620] text-[#F2E9DC] text-xs font-medium hover:border-[#D4A853]/65 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  {copiedState === 'whatsapp' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#D4A853]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-3.5 h-3.5 text-[#D4A853]" />
                      WhatsApp Text
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={onPrint}
                  className="px-3.5 py-2.5 rounded-lg border border-[#D4A853]/30 bg-[#1D1620] text-[#F2E9DC] text-xs font-medium hover:border-[#D4A853]/65 transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5 text-[#D4A853]" />
                  Print Keepsake
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
