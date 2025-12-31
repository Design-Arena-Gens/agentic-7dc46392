import { formatDistance } from "@/lib/location";
import type { Doctor } from "@/lib/doctors";
import {
  CalendarIcon,
  GlobeAltIcon,
  MapPinIcon,
  PhoneIcon,
  StarIcon,
  UserCircleIcon
} from "@heroicons/react/24/outline";

type DoctorCardProps = {
  doctor: Doctor;
  distanceKm?: number;
};

const accentPill =
  "inline-flex items-center gap-1 rounded-full bg-brand-sky-50 px-3 py-1 text-xs font-medium text-brand-sky-700";

export function DoctorCard({ doctor, distanceKm }: DoctorCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg">
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {doctor.name}
            </h3>
            <p className="text-sm font-medium text-brand-sky-700">
              {doctor.specialty}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-600">
            <StarIcon className="h-4 w-4" aria-hidden />
            <span>{doctor.rating.toFixed(2)}</span>
            <span className="text-xs text-slate-400">
              ({doctor.totalReviews})
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-600">{doctor.bio}</p>

        <dl className="space-y-3 text-sm text-slate-600">
          <div className="flex items-start gap-2">
            <UserCircleIcon className="mt-0.5 h-5 w-5 text-brand-sky-600" />
            <div>
              <dt className="sr-only">Experience</dt>
              <dd>
                {doctor.yearsExperience}+ years experience ·{" "}
                {doctor.acceptingNewPatients ? (
                  <span className="font-medium text-emerald-600">
                    Accepting new patients
                  </span>
                ) : (
                  <span className="font-medium text-rose-600">
                    Currently waitlisted
                  </span>
                )}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 h-5 w-5 text-brand-sky-600" />
            <div>
              <dt className="sr-only">Location</dt>
              <dd>
                <span className="font-medium">{doctor.location.clinic}</span>
                <br />
                {doctor.location.address}, {doctor.location.city},{" "}
                {doctor.location.state}
              </dd>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-brand-sky-600" />
            <div>
              <dt className="sr-only">Next available</dt>
              <dd>{doctor.nextAvailable}</dd>
            </div>
          </div>

            <div className="flex items-center gap-2">
              <PhoneIcon className="h-5 w-5 text-brand-sky-600" />
              <div className="space-x-2">
                <span className={accentPill}>
                  {doctor.telehealth ? "Telehealth friendly" : "In-person only"}
                </span>
                {doctor.telehealth && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                    <GlobeAltIcon className="h-4 w-4" aria-hidden />
                    Virtual visits
                  </span>
                )}
              </div>
            </div>
        </dl>
      </div>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
        <div className="flex flex-wrap items-center gap-2 text-slate-500">
          {doctor.languages.map((language) => (
            <span key={language} className={accentPill}>
              {language}
            </span>
          ))}
        </div>
        <div className="text-right">
          {typeof distanceKm === "number" && distanceKm >= 0 && (
            <p className="text-xs uppercase tracking-wide text-slate-400">
              {formatDistance(distanceKm)} away
            </p>
          )}
          <button className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-sky-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky-600">
            View availability
          </button>
        </div>
      </footer>
    </article>
  );
}
