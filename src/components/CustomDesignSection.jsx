import { useState } from "react";
import { UploadCloud, CheckCircle2 } from "lucide-react";
import { businessTypes, categories } from "../data/products";

export default function CustomDesignSection() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="custom-design" className="px-4 md:px-8 py-16 md:py-24">
      <div className="max-w-6xl mx-auto rounded-3xl border border-line bg-surface overflow-hidden grid lg:grid-cols-2">
        <div className="p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-surface to-surface-raised">
          <span className="text-xs font-mono uppercase tracking-widest text-teal">Custom Design</span>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-paper mt-2 mb-4 leading-tight">
            See Your Business on Your Board.
          </h2>
          <p className="text-paper-dim leading-relaxed mb-6">
            Share your logo and business details — our design team prepares a free visual preview
            of your board before anything gets manufactured. No guesswork, no surprises.
          </p>
          <ul className="space-y-3">
            {["Free design preview", "Approve before we manufacture", "Typically ready in 24–48 hours"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-paper">
                  <CheckCircle2 size={17} className="text-amber shrink-0" />
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-line">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <CheckCircle2 size={40} className="text-teal mb-4" />
              <h3 className="font-display font-semibold text-xl text-paper mb-2">
                Your design request has been received.
              </h3>
              <p className="text-paper-dim text-sm max-w-xs">
                Our team will prepare a preview for you and reach out on the contact details you shared.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Business Name">
                  <input required type="text" className="input" placeholder="e.g. Cafe Mocha" />
                </Field>
                <Field label="Business Type">
                  <select required className="input">
                    <option value="">Select type</option>
                    {businessTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Select Product">
                  <select required className="input">
                    <option value="">Select product</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Select Size">
                  <select required className="input">
                    <option value="">Select size</option>
                    <option>A4</option>
                    <option>A3</option>
                    <option>Custom</option>
                  </select>
                </Field>
              </div>

              <Field label="Select Shape">
                <select className="input">
                  <option value="">Not applicable</option>
                  <option>Round</option>
                  <option>Square</option>
                </select>
              </Field>

              <Field label="Upload Logo">
                <label className="flex items-center gap-3 border border-dashed border-line rounded-xl px-4 py-3 cursor-pointer hover:border-teal transition-colors">
                  <UploadCloud size={18} className="text-paper-dim shrink-0" />
                  <span className="text-sm text-paper-dim truncate">
                    {fileName || "Click to upload your logo (PNG, JPG, SVG)"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                  />
                </label>
              </Field>

              <Field label="Additional Requirement">
                <textarea rows={3} className="input resize-none" placeholder="Tell us about colors, text, layout preferences..." />
              </Field>

              <button
                type="submit"
                className="mt-2 bg-amber text-ink font-semibold rounded-full py-3.5 hover:brightness-110 transition-all"
              >
                Get My Design Preview
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-paper-dim">{label}</span>
      {children}
    </label>
  );
}
