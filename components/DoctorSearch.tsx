/* eslint-disable no-nested-ternary */
"use client";

import { useEffect, useMemo, useState } from "react";
import { doctors, type Doctor } from "@/lib/doctors";
import { calculateDistanceKm, type Coordinates } from "@/lib/location";
import { DoctorCard } from "./DoctorCard";
import {
  ArrowPathIcon,
  CheckCircleIcon,
  MapPinIcon,
  MagnifyingGlassIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";

type SortOption = "best" | "distance" | "availability";

type AugmentedDoctor = {
  doctor: Doctor;
  distanceKm: number | null;
};

const MIN_RATING_OPTIONS = [0, 4, 4.5];
const DISTANCE_STEPS = [5, 10, 25, 50, 100];

function createCityCatalog(doctorsList: Doctor[]) {
  const map = new Map<
    string,
    { lat: number; lng: number; state: string; sampleClinic: string }
  >();

  doctorsList.forEach((doctor) => {
    const key = `${doctor.location.city}, ${doctor.location.state}`;
    if (!map.has(key)) {
      map.set(key, {
        lat: doctor.location.lat,
        lng: doctor.location.lng,
        state: doctor.location.state,
        sampleClinic: doctor.location.clinic
      });
    }
  });

  return Array.from(map.entries()).map(([label, data]) => ({
    label,
    ...data
  }));
}

export function DoctorSearch() {
  const [query, setQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All specialties");
  const [minRating, setMinRating] = useState(4);
  const [newPatientsOnly, setNewPatientsOnly] = useState(true);
  const [telehealthOnly, setTelehealthOnly] = useState(false);
  const [selectedInsurance, setSelectedInsurance] = useState("Any insurance");
  const [sortOption, setSortOption] = useState<SortOption>("best");
  const [maxDistanceKm, setMaxDistanceKm] = useState(25);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "loading" | "ready" | "denied" | "error"
  >("idle");
  const [manuallySelectedCity, setManuallySelectedCity] = useState<
    string | null
  >(null);

  const specialties = useMemo(() => {
    const unique = new Set(doctors.map((doctor) => doctor.specialty));
    return ["All specialties", ...Array.from(unique).sort()];
  }, []);

  const insuranceOptions = useMemo(() => {
    const unique = new Set<string>();
    doctors.forEach((doctor) =>
      doctor.insurances.forEach((provider) => unique.add(provider))
    );
    return ["Any insurance", ...Array.from(unique).sort()];
  }, []);

  const cityCatalog = useMemo(() => createCityCatalog(doctors), []);

  useEffect(() => {
    if (manuallySelectedCity) {
      const foundCity = cityCatalog.find(
        (city) => city.label === manuallySelectedCity
      );
      if (foundCity) {
        setUserLocation({ lat: foundCity.lat, lng: foundCity.lng });
        setLocationStatus("ready");
      }
    }
  }, [manuallySelectedCity, cityCatalog]);

  const requestGeolocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus("error");
      return;
    }

    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
        setLocationStatus("ready");
      },
      (error) => {
        console.error("Geolocation error", error);
        setLocationStatus(error.code === error.PERMISSION_DENIED ? "denied" : "error");
      },
      { maximumAge: 1000 * 60 * 5, timeout: 8000 }
    );
  };

  const augmentedDoctors = useMemo<AugmentedDoctor[]>(() => {
    return doctors.map((doctor) => {
      const distance = userLocation
        ? calculateDistanceKm(userLocation, {
            lat: doctor.location.lat,
            lng: doctor.location.lng
          })
        : null;

      return {
        doctor,
        distanceKm: distance
      };
    });
  }, [userLocation]);

  const filteredDoctors = useMemo(() => {
    return augmentedDoctors
      .filter(({ doctor, distanceKm }) => {
        const matchesQuery = query
          .trim()
          .toLowerCase()
          .split(/\s+/)
          .every((token) => {
            if (!token) return true;
            return (
              doctor.name.toLowerCase().includes(token) ||
              doctor.specialty.toLowerCase().includes(token) ||
              doctor.location.clinic.toLowerCase().includes(token) ||
              doctor.location.city.toLowerCase().includes(token) ||
              doctor.languages.some((language) =>
                language.toLowerCase().includes(token)
              )
            );
          });

        if (!matchesQuery) return false;

        if (
          selectedSpecialty !== "All specialties" &&
          doctor.specialty !== selectedSpecialty
        ) {
          return false;
        }

        if (doctor.rating < minRating) {
          return false;
        }

        if (newPatientsOnly && !doctor.acceptingNewPatients) {
          return false;
        }

        if (telehealthOnly && !doctor.telehealth) {
          return false;
        }

        if (
          selectedInsurance !== "Any insurance" &&
          !doctor.insurances.includes(selectedInsurance)
        ) {
          return false;
        }

        if (
          userLocation &&
          typeof distanceKm === "number" &&
          distanceKm > maxDistanceKm
        ) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === "distance") {
          if (a.distanceKm === null && b.distanceKm === null) return 0;
          if (a.distanceKm === null) return 1;
          if (b.distanceKm === null) return -1;
          return a.distanceKm - b.distanceKm;
        }

        if (sortOption === "availability") {
          if (a.doctor.acceptingNewPatients && !b.doctor.acceptingNewPatients) {
            return -1;
          }
          if (!a.doctor.acceptingNewPatients && b.doctor.acceptingNewPatients) {
            return 1;
          }
          return b.doctor.rating - a.doctor.rating;
        }

        const ratingDelta = b.doctor.rating - a.doctor.rating;
        if (ratingDelta !== 0) return ratingDelta;

        const reviewDelta = b.doctor.totalReviews - a.doctor.totalReviews;
        if (reviewDelta !== 0) return reviewDelta;

        if (a.distanceKm === null || b.distanceKm === null) return 0;
        return a.distanceKm - b.distanceKm;
      });
  }, [
    augmentedDoctors,
    maxDistanceKm,
    minRating,
    newPatientsOnly,
    query,
    selectedInsurance,
    selectedSpecialty,
    sortOption,
    telehealthOnly,
    userLocation
  ]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-20 pt-10">
      <section className="rounded-3xl bg-gradient-to-br from-brand-sky-600 via-brand-sky-600/90 to-brand-sky-700 p-8 text-white shadow-lg sm:p-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              <SparklesIcon className="h-4 w-4" aria-hidden />
              PulseFinder
            </span>
            <h1 className="text-3xl font-semibold sm:text-4xl">
              Find the right doctor, right now
            </h1>
            <p className="max-w-2xl text-sm text-white/80 sm:text-base">
              PulseFinder curates highly rated clinicians nearby based on peer
              reviews, real-time availability, and telehealth access. Filter by
              specialty, language, insurance, and distance to get care that
              fits your lifestyle.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-medium text-white/80">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                <CheckCircleIcon className="h-4 w-4" aria-hidden />
                Verified reviews
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                <CheckCircleIcon className="h-4 w-4" aria-hidden />
                Hybrid care options
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1">
                <CheckCircleIcon className="h-4 w-4" aria-hidden />
                Top specialists
              </span>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-2xl bg-white/10 p-5 text-sm backdrop-blur">
            <h2 className="text-lg font-semibold text-white">Care snapshot</h2>
            <ul className="mt-4 space-y-3 text-white/80">
              <li className="flex items-center justify-between">
                <span>Avg rating</span>
                <span className="font-semibold">
                  {(
                    doctors.reduce((sum, d) => sum + d.rating, 0) /
                    doctors.length
                  ).toFixed(2)}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Specialties</span>
                <span className="font-semibold">{specialties.length - 1}</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Languages</span>
                <span className="font-semibold">
                  {
                    Array.from(
                      new Set(doctors.flatMap((doctor) => doctor.languages))
                    ).length
                  }
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 items-center rounded-full border border-slate-200 bg-white px-3 text-sm text-slate-500">
                <MapPinIcon className="mr-2 h-5 w-5 text-brand-sky-600" />
                <select
                  value={manuallySelectedCity ?? ""}
                  onChange={(event) =>
                    setManuallySelectedCity(
                      event.target.value === "" ? null : event.target.value
                    )
                  }
                  className="min-w-[180px] bg-transparent text-sm text-slate-700 focus:outline-none"
                >
                  <option value="">Pick a city</option>
                  {cityCatalog.map((city) => (
                    <option key={city.label} value={city.label}>
                      {city.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={requestGeolocation}
                className="inline-flex items-center gap-2 rounded-full border border-brand-sky-600 px-4 py-2 text-sm font-semibold text-brand-sky-600 transition hover:bg-brand-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-sky-600"
              >
                <ArrowPathIcon
                  className={`h-4 w-4 ${
                    locationStatus === "loading" ? "animate-spin" : ""
                  }`}
                  aria-hidden
                />
                {locationStatus === "idle" && "Use my location"}
                {locationStatus === "loading" && "Locating..."}
                {locationStatus === "ready" && "Location active"}
                {locationStatus === "denied" && "Location blocked"}
                {locationStatus === "error" && "Location unavailable"}
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              {userLocation ? (
                <span>
                  Sorted by {sortOption === "best" ? "Pulse score" : sortOption}
                </span>
              ) : (
                <span>Enable location to unlock distance-based ranking</span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
              <MagnifyingGlassIcon className="h-5 w-5 text-brand-sky-600" />
              <input
                value={query}
                placeholder="Search by doctor, specialty, clinic, or language"
                onChange={(event) => setQuery(event.target.value)}
                className="w-full bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="flex w-full flex-wrap items-center gap-3 text-sm text-slate-600 sm:w-auto">
              <select
                value={selectedSpecialty}
                onChange={(event) => setSelectedSpecialty(event.target.value)}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-sky-400 focus:border-brand-sky-500 focus:outline-none"
              >
                {specialties.map((specialtyOption) => (
                  <option key={specialtyOption} value={specialtyOption}>
                    {specialtyOption}
                  </option>
                ))}
              </select>

              <select
                value={selectedInsurance}
                onChange={(event) => setSelectedInsurance(event.target.value)}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-sky-400 focus:border-brand-sky-500 focus:outline-none"
              >
                {insuranceOptions.map((insurance) => (
                  <option key={insurance} value={insurance}>
                    {insurance}
                  </option>
                ))}
              </select>

              <select
                value={sortOption}
                onChange={(event) =>
                  setSortOption(event.target.value as SortOption)
                }
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-brand-sky-400 focus:border-brand-sky-500 focus:outline-none"
              >
                <option value="best">Best match</option>
                <option value="distance" disabled={!userLocation}>
                  Closest first
                </option>
                <option value="availability">Fastest availability</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Minimum rating
              </label>
              <div className="flex flex-wrap gap-2">
                {MIN_RATING_OPTIONS.map((ratingOption) => (
                  <button
                    key={ratingOption}
                    type="button"
                    onClick={() => setMinRating(ratingOption)}
                    className={`rounded-full px-3 py-1 text-sm font-medium transition ${
                      minRating === ratingOption
                        ? "bg-brand-sky-600 text-white shadow-sm"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {ratingOption === 0 ? "Any" : `${ratingOption}+`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Care mode
              </label>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newPatientsOnly}
                    onChange={(event) =>
                      setNewPatientsOnly(event.target.checked)
                    }
                    className="h-4 w-4 rounded border border-slate-300 text-brand-sky-600 focus:ring-brand-sky-600"
                  />
                  <span>Open to new patients</span>
                </label>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={telehealthOnly}
                    onChange={(event) =>
                      setTelehealthOnly(event.target.checked)
                    }
                    className="h-4 w-4 rounded border border-slate-300 text-brand-sky-600 focus:ring-brand-sky-600"
                  />
                  <span>Telehealth ready</span>
                </label>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Max distance
              </label>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <select
                  value={maxDistanceKm}
                  onChange={(event) =>
                    setMaxDistanceKm(Number(event.target.value))
                  }
                  disabled={!userLocation}
                  className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
                >
                  {DISTANCE_STEPS.map((distance) => (
                    <option key={distance} value={distance}>
                      Up to {distance} km
                    </option>
                  ))}
                </select>
                {!userLocation ? (
                  <span className="text-xs text-slate-400">
                    Enable location to filter distance
                  </span>
                ) : (
                  <span className="text-xs text-slate-500">
                    Showing within {maxDistanceKm} km
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl bg-white p-4 shadow-sm">
              <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Active filters
              </label>
              <div className="flex flex-wrap gap-2 text-xs font-medium text-brand-sky-600">
                {newPatientsOnly && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    New patients
                  </span>
                )}
                {telehealthOnly && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    Telehealth
                  </span>
                )}
                {selectedInsurance !== "Any insurance" && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    {selectedInsurance}
                  </span>
                )}
                {selectedSpecialty !== "All specialties" && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    {selectedSpecialty}
                  </span>
                )}
                {minRating > 0 && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    {minRating}+ rating
                  </span>
                )}
                {userLocation && (
                  <span className="rounded-full bg-brand-sky-50 px-3 py-1">
                    ≤ {maxDistanceKm} km
                  </span>
                )}
                {!newPatientsOnly &&
                  !telehealthOnly &&
                  selectedInsurance === "Any insurance" &&
                  selectedSpecialty === "All specialties" &&
                  minRating === 0 && (
                    <span className="text-slate-400">
                      No active filters applied
                    </span>
                  )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredDoctors.length}
              </span>{" "}
              {filteredDoctors.length === 1 ? "doctor" : "doctors"}
            </p>
            {userLocation && (
              <p className="text-xs text-slate-400">
                Distances calculated from your active location
              </p>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {filteredDoctors.map(({ doctor, distanceKm }) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                distanceKm={distanceKm ?? undefined}
              />
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
              <SparklesIcon className="h-8 w-8 text-brand-sky-400" />
              <p className="text-sm font-semibold text-slate-700">
                No matches — adjust your filters
              </p>
              <p className="text-sm text-slate-500">
                Try widening your distance, lowering the minimum rating, or
                enabling telehealth.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
