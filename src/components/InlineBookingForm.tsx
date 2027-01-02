import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

import { formError, getCameFrom, logBookingSubmit } from "@/lib/leadSource";
import { BOOKED_NOTE } from "@/lib/bookingTiming";
import { matchService } from "@/lib/matchService";
const INSPECTION_TYPES = [
  { label: "Pre-Purchase Inspection — from $450", value: "Pre-Purchase Inspection" },
  { label: "Pre-Listing Inspection — from $450", value: "Pre-Listing Inspection" },
  { label: "Condo Inspection — from $399", value: "Condo Inspection" },
  { label: "New Construction / PDI — From $399 (condo)", value: "New Construction / PDI" },
  { label: "Thermal Imaging — From $150", value: "Thermal Imaging" },
  { label: "Mold Inspection — from $450", value: "Mold Inspection" },
  { label: "Asbestos Testing — $350 + $110/sample", value: "Asbestos Testing" },
  { label: "Air Quality Testing — From $650", value: "Air Quality Testing" },
  { label: "Well Water Testing — $299 + $220/sample", value: "Well Water Testing" },
  { label: "Lead Paint Testing — $350 + $150/sample", value: "Lead Paint Testing" },
  { label: "Designated Substance Survey (DSS) — Quoted per building", value: "Designated Substance Survey (DSS)" },
  { label: "Commercial Inspection — From $749", value: "Commercial Inspection" },
  { label: "Forensic Renovation Inspection — $649", value: "Forensic Renovation Inspection" },
  { label: "Other / Not Sure", value: "Other / Not Sure" },
];

interface InlineBookingFormProps {
  defaultService?: string;
  city?: string;
}

export function InlineBookingForm({ defaultService = "", city }: InlineBookingFormProps) {
  const [form, setForm] = useState({
    service: matchService(defaultService, INSPECTION_TYPES.map((t) => t.value)),
    name: "",
    phone: "",
    email: "",
    city: city || "",
    preferred_date: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.service || !form.name || !form.phone) return;
    setStatus("sending");
    try {
      const res = await fetch("https://wjxbojjhyocrxqkfnxmz.supabase.co/functions/v1/save-booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndqeGJvampoeW9jcnhxa2ZueG16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxOTY3NzMsImV4cCI6MjA4OTc3Mjc3M30.-QlS8qmiGs5cqlUOZP5_iMGbBoPyeimXhLOU6lwO-fQ",
        },
        body: JSON.stringify({
          service: form.service,
          name: form.name,
          phone: form.phone,
          email: form.email || "",
          city: form.city || "",
          preferred_date: form.preferred_date || "Flexible",
          came_from: getCameFrom("inline form"),
        }),
      });
      if (res.ok) { logBookingSubmit("inline form"); setStatus("sent"); } else { formError("inline form", res.status); setStatus("error"); }
    } catch {
      formError("inline form", 0);
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-4 text-center">
        <CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-2" />
        <p className="font-bold text-lg text-foreground mb-1">Thank You, We Have Your Booking!</p>
        <p className="text-muted-foreground text-sm">{form.email ? BOOKED_NOTE : BOOKED_NOTE.replace(", and a confirmation email is on its way", "").replace("contact you by email", "contact you")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label htmlFor="ibf-service" className="block text-xs font-semibold text-foreground mb-1">
          Inspection Type <span className="text-red-500">*</span>
        </label>
        <select
          id="ibf-service"
          name="service"
          value={form.service}
          onChange={handleChange}
          required
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="" disabled>Select inspection…</option>
          {INSPECTION_TYPES.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="ibf-name" className="block text-xs font-semibold text-foreground mb-1">
            Your Name <span className="text-red-500">*</span>
          </label>
          <input
            id="ibf-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            autoComplete="name"
            placeholder="John Smith"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="ibf-phone" className="block text-xs font-semibold text-foreground mb-1">
            Phone <span className="text-red-500">*</span>
          </label>
          <input
            id="ibf-phone"
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            autoComplete="tel"
            placeholder="(647) 555-0100"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div>
        <label htmlFor="ibf-email" className="block text-xs font-semibold text-foreground mb-1">
          Email <span className="font-normal text-muted-foreground">(for your confirmation)</span>
        </label>
        <input
          id="ibf-email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          placeholder="you@email.com"
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="ibf-city" className="block text-xs font-semibold text-foreground mb-1">
            City
          </label>
          <input
            id="ibf-city"
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            autoComplete="address-level2"
            placeholder="Toronto"
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div>
          <label htmlFor="ibf-date" className="block text-xs font-semibold text-foreground mb-1">Preferred Date</label>
          <input
            id="ibf-date"
            type="date"
            name="preferred_date"
            value={form.preferred_date}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      {status === "error" && (
        <p className="text-xs text-red-500">Something went wrong. Call (647) 801-9311 to book.</p>
      )}

      <Button type="submit" className="w-full" disabled={status === "sending"}>
        {status === "sending" ? (
          <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Submitting…</>
        ) : (
          "Book My Inspection"
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        No payment required · We'll call within 30 minutes
      </p>
    </form>
  );
}
