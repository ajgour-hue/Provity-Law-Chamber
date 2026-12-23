
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowUpRight,
  Navigation,
} from "lucide-react";

const officeLocation =
  "Near Zindal Hospital, Tirupati Street, Ayodhya Bypass, Bhopal, Madhya Pradesh, India";

const officeDetails = [
  {
    icon: MapPin,
    title: "Office Address",
    value:
      "Near Zindal Hospital, Tirupati Street, Ayodhya Bypass, Bhopal, Madhya Pradesh.",
  },
  {
    icon: Clock,
    title: "Office Hours",
    value: "Add confirmed office hours",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "Add office phone number",
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "Add official email address",
  },
];

export default function OfficeInfo() {
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    officeLocation
  )}&output=embed`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    officeLocation
  )}`;

  return (
    <div className="flex flex-col gap-6">
      {/* Office Details */}
      <div className="border border-[#E2E7F0] bg-white p-6 sm:p-7">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8963E]">
          Visit Our Office
        </span>

        <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0B1F3A]">
          Let's Connect
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#5B6B7F]">
          Reach out to our team or visit our office for professional legal
          assistance.
        </p>

        <div className="mt-7 space-y-6">
          {officeDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#EEF1F6] text-[#B8963E]">
                  <Icon size={19} />
                </div>

                <div className="min-w-0 pt-0.5">
                  <h3 className="text-sm font-semibold text-[#0B1F3A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#5B6B7F]">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <a
          href="https://wa.me/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 flex min-h-12 items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1B3A6B]"
        >
          <MessageCircle size={18} className="text-[#B8963E]" />
          WhatsApp Us
          <ArrowUpRight size={16} />
        </a>
      </div>

      {/* Map */}
      <div className="overflow-hidden border border-[#E2E7F0] bg-white">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
              Find Our Office
            </h3>
            <p className="mt-1 text-xs text-[#5B6B7F]">
              Ayodhya Bypass, Bhopal
            </p>
          </div>

          <MapPin size={21} className="text-[#B8963E]" />
        </div>

        <div className="h-[220px] w-full bg-[#EEF1F6]">
          <iframe
            title="PROVITY Law Chamber Office Location"
            src={mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 border-t border-[#E2E7F0] px-4 py-3 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#EEF1F6]"
        >
          <Navigation size={17} className="text-[#B8963E]" />
          Get Directions
          <ArrowUpRight size={16} />
        </a>
      </div>
    </div>
  );
}
