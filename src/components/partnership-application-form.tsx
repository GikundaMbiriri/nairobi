"use client";

import { useState } from "react";

const partnershipTypes = [
  {
    id: "A",
    label: "General",
    description:
      "Attractions, personal services, recreation, retail, tour companies, and event service providers (A/V, security, florists, photographers, printers, etc.).",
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
  "mt-2 w-full rounded-[4px] border-0 bg-white px-3 py-2.5 text-[13px] text-black shadow-[0_0_0_1px_rgba(0,0,0,0.08)] outline-none transition placeholder:text-black/35 focus:shadow-[0_0_0_1.5px_#12AFB9] sm:text-[14px]";

const labelClass =
  "block text-[13px] font-bold leading-tight text-black sm:text-[14px]";

const sectionTitleClass =
  "text-[17px] font-bold tracking-tight text-black sm:text-[18px]";

const dividerClass = "border-t border-black/15";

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
      className="bg-[#F1F2F0] px-[max(1rem,6vw)] pb-16 pt-4 text-black sm:px-[8vw] sm:pb-20 sm:pt-6"
    >
      <div className="mx-auto max-w-[52rem]">
        <h2 className="font-slab text-center text-[clamp(1.45rem,3vw,1.85rem)] font-black tracking-tight">
          PARTNERSHIP APPLICATION
        </h2>

        <form
          className="mt-10 space-y-0 sm:mt-12"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Company Information */}
          <fieldset>
            <legend className={sectionTitleClass}>Company Information</legend>
            <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field
                label="Company Name"
                name="companyName"
                placeholder="Your Company Name"
              />
              <Field
                label="Address"
                name="address"
                placeholder="Your Company Address"
              />
              <Field
                label="City"
                name="city"
                placeholder="Your Company City"
              />
              <Field
                label="Zip Code"
                name="zip"
                placeholder="Your Company Zip Code"
              />
            </div>
            <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-3">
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

          <div className={`${dividerClass} my-9 sm:my-11`} />

          {/* Social Media */}
          <fieldset>
            <legend className={sectionTitleClass}>Social Media</legend>
            <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field
                label="Facebook URL"
                name="facebook"
                placeholder="https://"
              />
              <Field
                label="Instagram URL"
                name="instagram"
                placeholder="https://"
              />
              <Field
                label="X (Twitter) URL"
                name="twitter"
                placeholder="https://"
              />
              <Field
                label="Tik Tok URL"
                name="tiktok"
                placeholder="https://"
              />
              <Field
                label="Linkedin URL"
                name="linkedin"
                placeholder="https://"
              />
              <Field
                label="Youtube URL"
                name="youtube"
                placeholder="https://"
              />
            </div>
          </fieldset>

          <div className={`${dividerClass} my-9 sm:my-11`} />

          {/* Main Contact */}
          <fieldset>
            <legend className={sectionTitleClass}>
              Main Contact Information
            </legend>
            <div className="mt-5 grid max-w-[16.5rem] gap-y-4">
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

          <div className={`${dividerClass} my-9 sm:my-11`} />

          {/* Website Listing */}
          <fieldset>
            <legend className={sectionTitleClass}>
              Website Listing Information
            </legend>

            <h3 className="mt-5 text-[14px] font-bold sm:text-[15px]">
              Partnership Types
            </h3>
            <ul className="mt-3 space-y-2 text-[12px] leading-[1.55] text-black/80 sm:text-[13px] sm:leading-[1.6]">
              {partnershipTypes.map((type) => (
                <li key={type.id}>
                  <span className="font-bold text-black">{type.label}:</span>{" "}
                  {type.description}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-[14px] font-bold sm:mt-9 sm:text-[15px]">
              Choose the partnership type applicable to you
            </p>
            <div className="mt-3.5 flex flex-col items-start gap-2">
              {partnershipTypes.map((type) => {
                const selected = partnerType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setPartnerType(type.id)}
                    className={`inline-flex items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-1.5 text-left text-[13px] font-semibold transition sm:text-[14px] ${
                      selected
                        ? "border-[#12AFB9] bg-[#12AFB9]/10 text-black"
                        : "border-black/15 bg-white text-black hover:border-[#12AFB9]"
                    }`}
                  >
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center rounded-[3px] text-[12px] font-bold text-white sm:size-7 sm:text-[13px] ${
                        selected ? "bg-[#0B1E4A]" : "bg-[#1a1a1a]"
                      }`}
                      aria-hidden
                    >
                      {type.id}
                    </span>
                    {type.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 max-w-[14rem] sm:mt-9">
              <Field
                label="Number of Meeting Rooms"
                name="meetingRooms"
              />
            </div>
            <div className="mt-4">
              <Field
                label="Capacity for Each Meeting Room"
                name="meetingRoomCapacity"
              />
            </div>
            <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field label="Total Capacity" name="venueCapacity" />
              <Field label="Cuisine Type" name="cuisineType" />
            </div>
            <div className="mt-4 max-w-[14rem]">
              <Field
                label="Menu URL"
                name="menuUrl"
                placeholder="https://"
              />
            </div>

            <div className="mt-5">
              <p className={labelClass}>Meal Offerings</p>
              <p className="mt-1 text-[12px] text-black/50">
                Please select all that apply
              </p>
              <div className="mt-2.5 space-y-2">
                {mealOptions.map((meal) => (
                  <label
                    key={meal}
                    className="flex items-center gap-2.5 text-[13px] sm:text-[14px]"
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

            <div className="mt-5 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field label="Total Capacity" name="diningCapacity" />
              <Field
                label="Outdoor Dining Capacity"
                name="outdoorDining"
              />
            </div>
            <div className="mt-4 max-w-[14rem]">
              <Field
                label="Private Dining Space?"
                name="privateDining"
              />
            </div>

            <div className={`${dividerClass} my-8 sm:my-9`} />

            <div className="max-w-[14rem]">
              <Field label="Type of Vehicle" name="vehicleType" />
            </div>
            <div className="mt-4 max-w-[14rem]">
              <Field
                label="Vehicle Description"
                name="vehicleDescription"
              />
            </div>
            <div className="mt-4 grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <Field
                label="Number of Vehicles Available"
                name="vehicleCount"
              />
              <Field label="Capacity" name="vehicleCapacity" />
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
              <Field label="Minimum Charter Hours" name="minHours" />
            </div>
          </fieldset>

          <div className={`${dividerClass} my-9 sm:my-11`} />

          {/* Description / Hours */}
          <fieldset className="space-y-5">
            <div>
              <label htmlFor="listingDescription" className={labelClass}>
                Description
              </label>
              <p className="mt-1 text-[12px] text-black/50">
                This will be used for your listing on VisitNairobiCity.com
              </p>
              <textarea
                id="listingDescription"
                name="listingDescription"
                rows={5}
                className={`${fieldClass} min-h-[7rem] resize-y`}
              />
            </div>
            <div className="max-w-[14rem]">
              <label htmlFor="bookNowUrl" className={labelClass}>
                Book Now URL
              </label>
              <p className="mt-1 text-[12px] italic text-black/50">
                if applicable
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
                className={`${fieldClass} mt-2 min-h-[6rem] resize-y`}
              />
            </div>
          </fieldset>

          <div className={`${dividerClass} my-9 sm:my-11`} />

          {/* Business Images */}
          <fieldset>
            <legend className={sectionTitleClass}>Business Images</legend>
            <p className="mt-3 max-w-[40rem] text-[12px] leading-[1.55] text-black/75 sm:text-[13px] sm:leading-[1.6]">
              5 MB Max File Size, no HEIC or TIFF files please. Please name each
              image with photo credit and a descriptive title before uploading.
              EX: descriptive-title_photographer-name
            </p>
            <p className="mt-3 text-[13px] sm:text-[14px]">
              Photo Upload Link:{" "}
              <a
                href="#application-form"
                className="font-bold text-[#12AFB9] underline-offset-2 hover:underline"
              >
                Here
              </a>
            </p>
            <label className="mt-4 flex items-start gap-2.5 text-[12px] leading-5 sm:text-[13px]">
              <input
                type="checkbox"
                checked={photosConfirmed}
                onChange={(e) => setPhotosConfirmed(e.target.checked)}
                className="mt-0.5 size-3.5 shrink-0 accent-[#12AFB9]"
              />
              I have clicked &apos;Here&apos; to upload any business photos
            </label>

            <div className="mt-9 sm:mt-10">
              <h3 className="text-[14px] font-bold sm:text-[15px]">
                Terms &amp; Conditions:
              </h3>
              <ol className="font-slab mt-3 list-decimal space-y-2.5 pl-5 text-[11px] leading-[1.65] text-black/70 sm:text-[12px] sm:leading-[1.7]">
                <li>
                  By submitting this application, you grant Visit Nairobi a
                  non-exclusive, royalty-free, worldwide license to use, display,
                  reproduce, and distribute submitted business information,
                  logos, and images for destination marketing, partner
                  directories, visitor guides, websites, social media, and related
                  promotional materials.
                </li>
                <li>
                  You represent that you own or have obtained all rights,
                  licenses, and permissions necessary for the content you submit,
                  including photo credits and model releases where required.
                </li>
                <li>
                  You agree to indemnify and hold harmless Visit Nairobi, Nairobi
                  City County, and their officers, employees, and agents from any
                  claims, damages, or expenses arising from your submitted
                  content or partnership participation.
                </li>
                <li>
                  Partnership acceptance is subject to review and approval.
                  Acceptance does not guarantee placement in every campaign,
                  publication, or channel.
                </li>
                <li>
                  Partnerships are subject to applicable dues, renewal terms, and
                  program guidelines. Visit Nairobi may update benefits and
                  requirements with notice to partners.
                </li>
              </ol>
            </div>

            <div className="mt-10 flex justify-center sm:mt-12">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[#12AFB9] px-8 py-2.5 text-[14px] font-bold tracking-[0.02em] text-white transition hover:brightness-110 sm:px-10 sm:py-3 sm:text-[15px]"
              >
                Next
                <span aria-hidden>→</span>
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
