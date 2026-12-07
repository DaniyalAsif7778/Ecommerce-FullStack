import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";

const fields = [
  { label: "First Name", required: true },
  { label: "Company Name" },
  { label: "Street Address", required: true },
  { label: "Apartment, floor, etc. (optional)" },
  { label: "Town/City", required: true },
  { label: "Phone Number", required: true, type: "tel" },
  { label: "Email Address", required: true, type: "email" },
];

export function CheckoutBillingFields({
  saved,
  onSavedChange,
}: {
  saved: boolean;
  onSavedChange: (saved: boolean) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {fields.map((field) => (
        <FormField
          key={field.label}
          label={field.label}
          required={field.required}
          className="text-subtle-ink"
        >
          <Input
            type={field.type ?? "text"}
            required={field.required}
            className="bg-secondary h-12 rounded-md border-0 px-4"
          />
        </FormField>
      ))}
      <label className="text-ink mt-1 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={saved}
          onChange={(event) => onSavedChange(event.target.checked)}
          className="accent-primary size-4"
        />
        Save this information for faster check-out next time
      </label>
    </div>
  );
}
