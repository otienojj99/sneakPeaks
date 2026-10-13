import React, { useMemo } from "react";

interface ColorInputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

/**
 * Normalize a hex string.
 * - Accepts "FFFFFF", "#FFFFFF", "fff", "#fff"
 * - Returns "#FFFFFF" (uppercase, 6-digit) or null if invalid
 */

export const normalizeHex = (raw: string): string | null => {
  if (!raw) return null;
  let hex = raw.trim().replace(/^#/, "");

  if (hex.length === 3) {
    hex = hex
      .split("")
      .map((c) => c + c)
      .join("");
  }

  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) return null;
  return `#${hex.toUpperCase()}`;
};

const ColorInput: React.FC<ColorInputProps> = ({
  label,
  value,
  onChange,
  placeholder = "e.g. FFFFFF or FF0000",
  error,
  disabled,
}) => {
  const normalized = useMemo(() => normalizeHex(value), [value]);
  const isValid = normalized !== null;

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}

      <div className="flex items-center gap-3">
        {/* Text input */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-mono select-none">
            #
          </span>
          <input
            type="text"
            value={value.replace(/^#/, "")}
            onChange={(e) => onChange(e.target.value.replace(/^#/, ""))}
            placeholder={placeholder.replace(/^#/, "")}
            disabled={disabled}
            maxLength={6}
            className={[
              "w-full pl-7 pr-3 py-2.5 rounded-lg border font-mono uppercase tracking-wide text-sm",
              "focus:outline-none focus:ring-2 transition-colors",
              error || (value && !isValid)
                ? "border-red-300 focus:ring-red-500/20 focus:border-red-400 bg-red-50/50"
                : "border-gray-200 focus:ring-emerald-500/20 focus:border-emerald-400 bg-white",
              disabled ? "bg-gray-50 text-gray-500" : "",
            ].join(" ")}
          />
        </div>

        {/* Swatch preview */}
        <div
          className="w-10 h-10 rounded-full border-2 border-gray-200 shrink-0 shadow-sm transition-colors"
          style={{
            backgroundColor: isValid ? normalized! : "transparent",
            // Checkerboard for empty / invalid
            backgroundImage: !isValid
              ? "linear-gradient(45deg, #eee 25%, transparent 25%), linear-gradient(-45deg, #eee 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #eee 75%), linear-gradient(-45deg, transparent 75%, #eee 75%)"
              : undefined,
            backgroundSize: !isValid ? "8px 8px" : undefined,
            backgroundPosition: !isValid
              ? "0 0, 0 4px, 4px -4px, -4px 0px"
              : undefined,
          }}
          aria-label={isValid ? `Color preview: ${normalized}` : "No color"}
        />

        {/* Hex value readout */}
        {isValid && (
          <span className="text-xs font-mono text-gray-500 w-16">
            {normalized}
          </span>
        )}
      </div>

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      {!error && value && !isValid && (
        <p className="text-xs text-red-500 mt-1">
          Enter a valid 3 or 6-digit hex code (e.g. FFFFFF)
        </p>
      )}
    </div>
  );
};

export default ColorInput;
