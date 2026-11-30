"use client";

import { Button } from "@/components/ui/Button";
import { FieldInput } from "./fields/FieldInput";
import callAdd from "../../../public/call-add.png";
import mail from "../../../public/mail.png";
import orangeCity from "../../../public/orange-city.png";
import orangeOffice from "../../../public/orange-office.png";
import city from "../../../public/city.png";
import { FieldSelect } from "./fields/FieldSelect";
import { CustomSelect } from "./fields/CustomSelect";
import { ChoiceGroup } from "./fields/ChoiceGroup";
import {
  propertyOptions,
  enquiryOptions,
  titleClaimOptions,
} from "../_data/options";
import { DocumentUpload } from "./fields/DocumentUpload";
import { CheckboxField } from "./fields/CheckboxField";
import { useFormContext } from "react-hook-form";
import { SearchValues } from "@/schemas/search";
import { useLocation } from "@/hooks/useLocation";
import { useMemo } from "react";
import { Loader2 } from "lucide-react";

export function StepParticulars({ onNext, loading }: { onNext: () => void, loading:boolean }) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<SearchValues>();

  const { data:locations=[], isLoading } = useLocation();
  console.log("dt", locations);

  const selectedState = watch("state");
  const selectedLga = watch("lga");
  const states = useMemo(
    () => [...new Set(locations.map((l) => l.state))],
    [locations],
  );

  const lgas = useMemo(
    () => [
      ...new Set(
        locations.filter((l) => l.state === selectedState).map((l) => l.lga),
      ),
    ],
    [locations, selectedState],
  );

  const cities = useMemo(
    () => [
      ...new Set(
        locations
          .filter((l) => l.state === selectedState && l.lga === selectedLga)
          .map((l) => l.city),
      ),
    ],
    [locations, selectedState, selectedLga],
  );
  return (
    <div className="flex flex-col gap-10 px-6 py-9 lg:px-16 lg:py-19">
      <div>
        <p className="text-[11px] font-extrabold text-[#464646] uppercase">
          Start a search
        </p>

        <div className="border border-b border-[#D8DFD4] my-4" />

        <h3 className="text-h3 text-black font-bold">Tell us what to search</h3>

        <p className="font-semibold text-small">
          Kindly enter the applicant(s) information
        </p>
      </div>

      <div className="flex flex-col gap-6">
        <FieldInput
          label="Applicant Name"
          id="applicantName"
          required
          icon={orangeOffice}
          iconTone="accent"
          placeholder="Enter applicant name"
          {...register("applicantName")}
          error={errors.applicantName?.message}
        />

        <FieldInput
          label="Email Address"
          id="email"
          type="email"
          required
          icon={mail}
          placeholder="Enter applicant email"
          {...register("email")}
          error={errors.email?.message}
        />

        <FieldInput
          label="Phone number"
          id="phone"
          type="tel"
          required
          icon={callAdd}
          placeholder="Enter applicant phone"
          {...register("phone")}
          error={errors.phone?.message}
        />

        <p className="text-small mt-3">Where is the property</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* <FieldSelect
            label="State"
            id="state"
            required
            icon={city}
            placeholder="Select state where property is located"
            error={errors.state?.message}
            {...register("state", {
              onChange: () => {
                setValue("lga", "");
                setValue("city", "");
              },
            })}
          >
            {states.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </FieldSelect>

          <FieldSelect
            label="Local Govt. (LGA)"
            id="lga"
            required
            icon={city}
            placeholder="Select local government where property is located"
            error={errors.lga?.message}
            {...register("lga", {
              onChange: () => setValue("city", ""),
            })}
          >
            {lgas.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </FieldSelect> */}
          <CustomSelect
  name="state"
  label="State"
  required
  icon={city}
  options={states}
  placeholder="Select state where property is located"
  onValueChange={() => {
    setValue("lga", "");
    setValue("city", "");
  }}
/>

<CustomSelect
  name="lga"
  label="Local Govt. (LGA)"
  required
  icon={city}
  options={lgas}
  disabled={!selectedState}
  placeholder="Select local government where property is located"
  onValueChange={() => setValue("city", "")}
/>


        </div>
        <CustomSelect
  name="city"
  label="City"
  required
  icon={orangeCity}
  iconTone="accent"
  options={cities}
  disabled={!selectedLga}
  placeholder="Select city where property is located"
/>
{/* 
        <FieldSelect
          label="City"
          id="city"
          required
          icon={orangeCity}
          iconTone="accent"
          placeholder="Select city where property is located"
          error={errors.city?.message}
          {...register("city")}
        >
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </FieldSelect> */}

        <FieldInput
          label="Address or description"
          id="address"
          required
          placeholder="Enter address of property"
          {...register("address")}
          error={errors.address?.message}
        />
      </div>

      <div>
        <p className="text-small mb-5">What is being sold</p>

        <div className="flex flex-col gap-6">
          <ChoiceGroup
            name="propertyType"
            label="Means of identification"
            required
            options={propertyOptions}
            columns={3}
          />

          <ChoiceGroup
            name="titleClaims"
            label="Title the seller claims"
            required
            multiple
            columns={1}
            exclusiveValue="Not sure"
            options={titleClaimOptions}
          />

          <ChoiceGroup
            name="purposeInquiry"
            label="Purpose of Inquiry"
            required
            multiple
            columns={2}
            options={enquiryOptions}
          />
        </div>

        <p className="text-small mt-3 mb-5">Document you already have</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <DocumentUpload
            name="surveyPlan"
            label="Survey Plan"
            hint="Survey Plan, Beacon Certificate, Surveyor's Report"
          />
          <DocumentUpload
            name="titleDocument"
            label="Title Documents"
            hint="C of O, deed, receipts"
          />
        </div>
      </div>

      <CheckboxField
        label="Create an account to track this search"
        description="We'll use the email and phone above. More information will be communicated after payment."
        {...register("createAccount")}
      />

      <Button onClick={onNext} disabled={loading} className="rounded-xl py-7 mb-8 lg:mb-20">
       {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "See the Price"} 
      </Button>
    </div>
  );
}
