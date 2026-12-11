"use client";

import { useState } from "react";

const partnershipTypes = [
  {
    id: "A",
    label: "General",
    description:
      "Attractions, personal services, recreation, retail, tour companies, and event service providers (A/V, security, florists, photographers, printers, etc.)",
  },
  {
    id: "B",
    label: "Food & Beverage",
    description:
      "Bars, breweries, distilleries, food trucks, lounges, and restaurants.",
  },
  {
    id: "C",
    label: "Event Venues",
    description:
      "Conference centers, banquet halls, co-working spaces, and special event venues.",
  },
  {
    id: "D",
    label: "Transportation",
    description:
      "Car rentals, charter services, limos, luxury sedans, rideshare, shuttles, and taxis.",
  },
  {
    id: "E",
    label: "Accommodations",
    description:
      "Hotels, motels, bed & breakfasts, and short-term rentals.",
  },
] as const;

const mealOptions = ["Breakfast", "Lunch", "Dinner", "Brunch"] as const;

const fieldClass =
  "mt-1.5 w-full rounded-[6px] border border-black/12 bg-white px-3 py-2.5 text-[13px] text-black outline-none transition placeholder:text-black/35 focus:border-[#12AFB9] focus:ring-1 focus:ring-[#12AFB9] sm:text-[14px]";

const labelClass = "block text-[12px] font-bold text-black sm:text-[13px]";

const legendClass =
  "font-bold text-[16px] tracking-tight text-black sm:text-[17px]";

export function PartnershipApplicationForm() {
  const [partnerType, setPartnerType] = useState<string>("A");
  const [meals, setMeals] = useState<string[]>([]);
  const [photosConfirmed, setPhotosConfirmed] = useState(false);

  function toggleMeal(meal: string) {
    setMeals((prev) =>
      prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal],
    );
  }

  return (
    <section
      id="application-form"
      className="bg-[#F1F2F0] px-[max(1rem,8vw)] pb-16 pt-6 text-black sm:pb-20 sm:pt-8"
    >
      <div className="mx-auto max-w-[40rem]">
        <div className="mb-7 flex items-center gap-3 sm:mb-8 sm:gap-4">
          <span aria-hidden className="h-px flex-1 bg-black/15" />
          <h2 className="font-display shrink-0 text-[clamp(1.5rem,3.2vw,1.95rem)] tracking-[0.06em]">
            PARTNERSHIP APPLICATION
          </h2>
          <span aria-hidden className="h-px flex-1 bg-black/15" />
        </div>

        <form
          className="space-y-10 sm:space-y-12"
          onSubmit={(e) => e.preventDefault()}
        >
          <fieldset>
            <legend className={legendClass}>Company Information</legend>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              <Field label="Company Name" name="companyName" placeholder="Company Name" />
              <Field
                label="Address"
                name="address"
                placeholder="Your Company Address"
              />
              <Field label="City" name="city" placeholder="Your Company City" />
              <Field
                label="Zip Code"
                name="zip"
                placeholder="Your Company Zip Code"
              />
            </div>
            <div className="mt-3.5 grid gap-3.5 sm:mt-4 sm:grid-cols-3 sm:gap-4">
              <Field
                label="Email"
                name="companyEmail"
                type="email"
                placeholder="email@domain.com"
              />
              <Field label="Main Phone Number" name="mainPhone" type="tel" />
              <Field
                label="Website URL"
                name="website"
                placeholder="https://"
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className={legendClass}>Social Media</legend>
            <div className="mt-4 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              <Field label="Facebook URL" name="facebook" placeholder="https://" />
              <Field label="Instagram URL" name="instagram" placeholder="https://" />
              <Field label="X (Twitter) URL" name="twitter" placeholder="https://" />
              <Field label="Tik Tok URL" name="tiktok" placeholder="https://" />
              <Field label="LinkedIn URL" name="linkedin" placeholder="https://" />
              <Field label="Youtube URL" name="youtube" placeholder="https://" />
            </div>
          </fieldset>

          <fieldset>
            <legend className={legendClass}>Main Contact Information</legend>
            <div className="mt-4 grid max-w-[20rem] gap-3.5 sm:gap-4">
              <Field
                label="Contact Name"
                name="contactName"
                placeholder="Your Contact Name"
              />
              <Field
                label="Title"
                name="contactTitle"
                placeholder="Your Company Title"
              />
              <Field label="Cell Phone" name="cellPhone" type="tel" />
              <Field
                label="Email"
                name="contactEmail"
                type="email"
                placeholder="email@domain.com"
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className={legendClass}>Website Listing Information</legend>
            <h3 className="mt-4 text-[13px] font-bold sm:text-[14px]">
              Partnership Types
            </h3>
            <ul className="mt-3 space-y-2.5 text-[13px] leading-[1.55] text-black/80 sm:text-[14px] sm:leading-[1.6]">
              {partnershipTypes.map((type) => (
                <li key={type.id}>
                  <span className="font-bold text-black">{type.label}:</span>{" "}
                  {type.description}
                </li>
              ))}
            </ul>

            <p className="mt-7 text-[13px] font-bold sm:mt-8 sm:text-[14px]">
              Choose the partnership type applicable to you.
            </p>
            <div className="mt-3 flex flex-col items-start gap-2">
              {partnershipTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  aria-label={`${type.id}: ${type.label}`}
                  onClick={() => setPartnerType(type.id)}
                  className={`min-w-[2.75rem] rounded-full border px-3.5 py-1 text-[13px] font-semibold transition ${
                    partnerType === type.id
                      ? "border-[#12AFB9] bg-[#12AFB9] text-white"
                      : "border-black/20 bg-white text-black hover:border-[#12AFB9]"
                  }`}
                >
                  {type.id}
                </button>
              ))}
            </div>

            {(partnerType === "C" || partnerType === "E") && (
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                <Field
                  label="Number of Meeting Rooms"
                  name="meetingRooms"
                />
                <Field
                  label="Capacity for Each Meeting Room"
                  name="meetingRoomCapacity"
                />
              </div>
            )}

            {(partnerType === "B" || partnerType === "C") && (
              <div className="mt-5 space-y-4">
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <Field label="Total Capacity" name="venueCapacity" />
                  <Field label="Cuisine Type" name="cuisineType" />
                </div>
                <Field
                  label="Menu URL"
                  name="menuUrl"
                  placeholder="https://"
                />
                <div>
                  <p className={labelClass}>Meal Offerings</p>
                  <p className="mt-1 text-[11px] text-black/50 sm:text-[12px]">
                    Please select all that apply
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    {mealOptions.map((meal) => (
                      <label
                        key={meal}
                        className="flex items-center gap-2 text-[13px] sm:text-[14px]"
                      >
                        <input
                          type="checkbox"
                          checked={meals.includes(meal)}
                          onChange={() => toggleMeal(meal)}
                          className="size-3.5 accent-[#12AFB9]"
                        />
                        {meal}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <Field label="Total Capacity" name="diningCapacity" />
                  <Field
                    label="Outdoor Dining Capacity"
                    name="outdoorDining"
                  />
                </div>
                <Field
                  label="Private Dining Space?"
                  name="privateDining"
                />
              </div>
            )}

            {partnerType === "D" && (
              <div className="mt-5 space-y-3.5 border-t border-black/10 pt-5 sm:space-y-4">
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <Field label="Type of Vehicle" name="vehicleType" />
                  <Field
                    label="Vehicle Description"
                    name="vehicleDescription"
                  />
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <Field
                    label="Number of Vehicles Available"
                    name="vehicleCount"
                  />
                  <Field label="Capacity" name="vehicleCapacity" />
                </div>
                <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
                  <Field label="AC Available?" name="acAvailable" />
                  <Field label="Step-on Guide?" name="stepOnGuide" />
                  <Field label="PA System?" name="paSystem" />
                  <Field
                    label="Restroom Available?"
                    name="restroomAvailable"
                  />
                  <Field
                    label="Estimated Cost Per Hour"
                    name="costPerHour"
                  />
                  <Field
                    label="Minimum Charter Hours"
                    name="minHours"
                  />
                </div>
              </div>
            )}
          </fieldset>

          <fieldset className="space-y-4 border-t border-black/10 pt-8 sm:space-y-5">
            <div>
              <label htmlFor="listingDescription" className={labelClass}>
                Description
              </label>
              <p className="mt-1 text-[11px] text-black/50 sm:text-[12px]">
                This will be used for your listing on VisitNairobiCity.com
              </p>
              <textarea
                id="listingDescription"
                name="listingDescription"
                rows={5}
                className={`${fieldClass} min-h-[6.5rem] resize-y`}
              />
            </div>
            <div className="max-w-[18rem]">
              <label htmlFor="bookNowUrl" className={labelClass}>
                Book Now URL
              </label>
              <p className="mt-1 text-[11px] text-black/50 sm:text-[12px]">
                If applicable
              </p>
              <input
                id="bookNowUrl"
                name="bookNowUrl"
                placeholder="https://"
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="hours" className={labelClass}>
                Days / Hours of Operation
              </label>
              <textarea
                id="hours"
                name="hours"
                rows={4}
                className={`${fieldClass} min-h-[5.5rem] resize-y`}
              />
            </div>
          </fieldset>

          <fieldset className="border-t border-black/10 pt-8">
            <legend className={legendClass}>Business Images</legend>
            <p className="mt-2.5 max-w-[36rem] text-[12px] leading-[1.55] text-black/70 sm:text-[13px] sm:leading-[1.6]">
              6 MB Max File Size, no HEIC or TIFF files please. Please name each
              image with photo credit and a descriptive title before uploading.
              EX: descriptive-title_photographer-name
            </p>
            <a
              href="#application-form"
              className="mt-3 inline-block text-[13px] font-bold text-[#12AFB9] underline-offset-2 hover:underline sm:text-[14px]"
            >
              Here
            </a>
            <label className="mt-4 flex items-start gap-2 text-[12px] leading-5 sm:text-[13px]">
              <input
                type="checkbox"
                checked={photosConfirmed}
                onChange={(e) => setPhotosConfirmed(e.target.checked)}
                className="mt-0.5 size-3.5 shrink-0 accent-[#12AFB9]"
              />
              I have clicked &apos;Here&apos; to upload any business photos
            </label>

            <p className="mt-7 text-[11px] leading-[1.65] text-black/60 italic sm:text-[12px] sm:leading-[1.7]">
              By submitting this application, you grant Visit Nairobi a
              non-exclusive, royalty-free license to use submitted images and
              business information for destination marketing, partner
              directories, and promotional materials. You confirm that you own
              or have rights to all submitted content and agree to indemnify
              Visit Nairobi against claims arising from its use. Partnership
              acceptance is subject to review and does not guarantee placement
              in every campaign or channel.
            </p>

            <div className="mt-9 flex justify-center sm:mt-10">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md bg-[#12AFB9] px-9 py-2.5 text-[13px] font-extrabold tracking-[0.06em] text-white transition hover:brightness-110 sm:px-10 sm:py-3 sm:text-[14px]"
              >
                Next →
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className={fieldClass}
      />
    </div>
  );
}
