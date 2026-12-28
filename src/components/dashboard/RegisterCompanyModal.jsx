"use client";

import { useState } from "react";
import { createCompany } from "@/lib/actions/companies";
import { uploadToCloudinary } from "@/lib/uploadImage";

const industries = ["Technology", "Finance", "Healthcare", "Education", "Marketing", "Other"];
const employeeRanges = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"];

const emptyForm = {
    name: "",
    industry: "",
    website: "",
    location: "",
    employees: "",
    description: "",
};

const inputClass =
    "h-11 w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60";

const errorInputClass = "border-red-500/60 focus:border-red-500/60";

const labelClass = "mb-1.5 block text-xs font-medium text-slate-300";

// Validation: error object return kore. Kono error na thakle object khali thake.
export function validateCompany(values) {
    const errors = {};

    if (!values.name.trim()) {
        errors.name = "Company name is required";
    } else if (values.name.trim().length < 2) {
        errors.name = "Name must be at least 2 characters";
    }

    if (!values.industry) {
        errors.industry = "Select an industry";
    }

    if (!values.website.trim()) {
        errors.website = "Website is required";
    } else if (!/^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(values.website.trim())) {
        errors.website = "Enter a valid domain, e.g. company.com";
    }

    if (!values.location.trim()) {
        errors.location = "Location is required";
    }

    if (!values.employees) {
        errors.employees = "Select an employee range";
    }

    if (values.description.trim().length < 20) {
        errors.description = "Description must be at least 20 characters";
    }

    return errors;
}

function Field({ label, error, children }) {
    return (
        <div>
            <label className={labelClass}>{label}</label>
            {children}
            {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        </div>
    );
}

export default function RegisterCompanyModal({ open, onClose, title = "Register New Company" }) {
    const [values, setValues] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [logoFile, setLogoFile] = useState(null);
    const [logoPreview, setLogoPreview] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [serverError, setServerError] = useState("");

    // Hooks er pore return rakha hoyeche
    if (!open) return null;
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

    const handleLogoChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setErrors((prev) => ({ ...prev, logo: "Image must be 5MB or smaller" }));
            return;
        }

        setLogoFile(file);
        setLogoPreview(URL.createObjectURL(file));
        setErrors((prev) => ({ ...prev, logo: undefined }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validateCompany(values);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setSubmitting(true);
        setServerError("");

        try {
            // 1. Logo thakle prothome cloud e upload
            let logoUrl = "";
            if (logoFile) {
                logoUrl = await uploadToCloudinary(logoFile);
            }

            // 2. Company data + logo URL database e
            const res = await createCompany({
                name: values.name.trim(),
                industry: values.industry,
                website: `https://${values.website.trim()}`,
                location: values.location.trim(),
                employees: values.employees,
                description: values.description.trim(),
                logo: logoUrl,
            });

            if (res.error) throw new Error(res.error);

            onClose();
        } catch (err) {
            setServerError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const hasError = (name) => Boolean(errors[name]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-zinc-900">
                {/* Header */}
                <div className="flex items-start justify-between border-b border-white/10 p-6">
                    <div>
                        <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
                        <p className="mt-1 text-sm text-slate-400">Enter your business details to start hiring on HireLoop.</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                    >
                        ✕
                    </button>
                </div>

                {/* Form */}
                <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
                    <div className="grid gap-5 md:grid-cols-2">
                        <Field label="Company Name *" error={errors.name}>
                            <input
                                name="name"
                                value={values.name}
                                onChange={handleChange}
                                placeholder="e.g. Acme Corp"
                                className={`${inputClass} ${hasError("name") ? errorInputClass : ""}`}
                            />
                        </Field>

                        <Field label="Industry *" error={errors.industry}>
                            <select
                                name="industry"
                                value={values.industry}
                                onChange={handleChange}
                                className={`${inputClass} ${hasError("industry") ? errorInputClass : ""}`}
                            >
                                <option value="" disabled>
                                    Select industry
                                </option>
                                {industries.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </Field>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <Field label="Website URL *" error={errors.website}>
                            <div
                                className={`flex overflow-hidden rounded-lg border bg-white/[0.03] ${hasError("website") ? "border-red-500/60" : "border-white/10"
                                    }`}
                            >
                                <span className="flex items-center border-r border-white/10 px-3 text-sm text-slate-500">
                                    https://
                                </span>
                                <input
                                    name="website"
                                    value={values.website}
                                    onChange={handleChange}
                                    placeholder="company.com"
                                    className="h-11 w-full bg-transparent px-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none"
                                />
                            </div>
                        </Field>

                        <Field label="Location *" error={errors.location}>
                            <input
                                name="location"
                                value={values.location}
                                onChange={handleChange}
                                placeholder="City, Country"
                                className={`${inputClass} ${hasError("location") ? errorInputClass : ""}`}
                            />
                        </Field>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                        <Field label="Employee Count Range *" error={errors.employees}>
                            <select
                                name="employees"
                                value={values.employees}
                                onChange={handleChange}
                                className={`${inputClass} ${hasError("employees") ? errorInputClass : ""}`}
                            >
                                <option value="" disabled>
                                    Select range
                                </option>
                                {employeeRanges.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </Field>

                        <Field label="Company Logo" error={errors.logo}>
                            <label className="flex h-11 cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-3.5 text-sm text-slate-400 transition-colors hover:border-indigo-500/40">
                                {logoPreview && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={logoPreview} alt="Logo preview" className="size-7 rounded object-cover" />
                                )}
                                <span className="truncate">{logoFile ? logoFile.name : "Upload image"}</span>
                                <span className="ml-auto shrink-0 text-xs text-slate-500">PNG, JPG up to 5MB</span>
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/svg+xml"
                                    onChange={handleLogoChange}
                                    className="sr-only"
                                />
                            </label>
                        </Field>
                    </div>

                    <Field label="Brief Description *" error={errors.description}>
                        <textarea
                            name="description"
                            value={values.description}
                            onChange={handleChange}
                            rows={4}
                            placeholder="Tell us about your company's mission and culture..."
                            className={`w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 text-sm text-slate-100 placeholder:text-slate-500 outline-none focus:border-indigo-500/60 ${hasError("description") ? errorInputClass : ""
                                }`}
                        />
                    </Field>

                    {/* Footer */}
                    {serverError && <p className="text-sm text-red-400">{serverError}</p>}

                    <div className="flex justify-end gap-3 border-t border-white/10 pt-5">
                        {/* Cancel button same */}
                        <button
                            type="submit"
                            disabled={submitting}
                            className="h-10 rounded-lg bg-slate-50 px-5 text-sm font-medium text-slate-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? "Registering..." : "Register Company"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}