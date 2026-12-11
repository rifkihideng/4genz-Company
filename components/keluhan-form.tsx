"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";

type FormValues = {
  nama: string;
  email: string;
  noHp: string;
  kategori: string;
  subjek: string;
  deskripsi: string;
  tanggalKejadian: string;
  lampiran: File | null;
  setuju: boolean;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  nama: "",
  email: "",
  noHp: "",
  kategori: "",
  subjek: "",
  deskripsi: "",
  tanggalKejadian: "",
  lampiran: null,
  setuju: false,
};

const inputClass =
  "w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-neutral-400 focus:border-[#C9A87C] dark:border-white/10 dark:bg-[#14141A] dark:text-[#F5F5F5]";

function validate(
  values: FormValues,
  t: (key: string) => string,
): FormErrors {
  const errors: FormErrors = {};

  if (!values.nama.trim()) errors.nama = t("form.error.nama");
  if (!values.email.trim()) {
    errors.email = t("form.error.email.required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = t("form.error.email.invalid");
  }
  if (!values.kategori) errors.kategori = t("form.error.kategori");
  if (!values.subjek.trim()) errors.subjek = t("form.error.subjek");
  if (!values.deskripsi.trim()) {
    errors.deskripsi = t("form.error.deskripsi.required");
  } else if (values.deskripsi.trim().length < 20) {
    errors.deskripsi = t("form.error.deskripsi.min");
  }
  if (!values.setuju) errors.setuju = t("form.error.setuju");

  return errors;
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
      >
        {label} {required && <span className="text-[#C9A87C]">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-2 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function KeluhanForm() {
  const { t } = useI18n();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function setField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    const allowed = ["image/jpeg", "image/png", "application/pdf"];

    setField("lampiran", file);
    if (file && !allowed.includes(file.type)) {
      setErrors((prev) => ({ ...prev, lampiran: t("form.error.lampiran.format") }));
    } else if (file && file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, lampiran: t("form.error.lampiran.size") }));
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitError(null);

    const nextErrors = validate(values, t);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/keluhan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: values.nama,
          email: values.email,
          noHp: values.noHp,
          kategori: values.kategori,
          subjek: values.subjek,
          deskripsi: values.deskripsi,
          tanggalKejadian: values.tanggalKejadian,
          lampiran: values.lampiran?.name ?? null,
        }),
      });

      if (!res.ok) throw new Error(t("form.error.submit"));
      setSubmitted(true);
    } catch {
      setSubmitError(t("form.error.generic"));
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
    setSubmitError(null);
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8 sm:pb-28 lg:px-10">
        <div className="mx-auto max-w-xl rounded-3xl border border-black/10 bg-white p-10 text-center dark:border-white/10 dark:bg-[#14141A]">
          <CheckCircle2 className="mx-auto size-12 text-[#C9A87C]" />
          <h2 className="mt-6 text-2xl font-semibold">{t("form.success.title")}</h2>
          <p className="mt-3 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
            {t("form.success.desc")}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-8 rounded-full bg-[#C9A87C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#B08D57]"
          >
            {t("form.success.again")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="grid grid-cols-[minmax(0,6.5rem)_minmax(0,1fr)] gap-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-stretch sm:gap-10">
        {/* Gambar customer service */}
        <div>
          <div className="relative h-full min-h-[480px] overflow-hidden rounded-3xl border border-black/10 dark:border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/keluhan.jpg"
              alt="Customer service dengan headset"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 pt-14 sm:block sm:p-8 sm:pt-20">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A87C]">
                {t("keluhan.image.badge")}
              </p>
              <p className="mt-2 text-lg font-semibold leading-snug text-white sm:mt-3 sm:text-xl">
                {t("keluhan.image.caption")}
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#14141A] sm:p-10"
        >
        <div className="grid gap-5 md:grid-cols-2">
          <Field label={t("form.nama")} htmlFor="nama" required error={errors.nama}>
            <input
              id="nama"
              type="text"
              autoComplete="name"
              placeholder={t("form.nama.placeholder")}
              value={values.nama}
              onChange={(e) => setField("nama", e.target.value)}
              className={cn(inputClass, errors.nama && "border-red-500/60 focus:border-red-500")}
              aria-invalid={!!errors.nama}
              aria-describedby={errors.nama ? "nama-error" : undefined}
            />
          </Field>

          <Field label={t("form.email")} htmlFor="email" required error={errors.email}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder={t("form.email.placeholder")}
              value={values.email}
              onChange={(e) => setField("email", e.target.value)}
              className={cn(inputClass, errors.email && "border-red-500/60 focus:border-red-500")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
          </Field>

          <Field label={t("form.noHp")} htmlFor="noHp">
            <input
              id="noHp"
              type="tel"
              autoComplete="tel"
              placeholder={t("form.noHp.placeholder")}
              value={values.noHp}
              onChange={(e) => setField("noHp", e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label={t("form.kategori")} htmlFor="kategori" required error={errors.kategori}>
            <select
              id="kategori"
              value={values.kategori}
              onChange={(e) => setField("kategori", e.target.value)}
              className={cn(
                inputClass,
                !values.kategori && "text-neutral-400",
                errors.kategori && "border-red-500/60 focus:border-red-500",
              )}
              aria-invalid={!!errors.kategori}
              aria-describedby={errors.kategori ? "kategori-error" : undefined}
            >
              <option value="" disabled>
                {t("form.kategori.placeholder")}
              </option>
              <option value="Layanan">{t("form.kategori.layanan")}</option>
              <option value="Website">{t("form.kategori.website")}</option>
              <option value="Produk">{t("form.kategori.produk")}</option>
              <option value="Pembayaran">{t("form.kategori.pembayaran")}</option>
              <option value="Lainnya">{t("form.kategori.lainnya")}</option>
            </select>
          </Field>

          <Field label={t("form.tanggal")} htmlFor="tanggalKejadian">
            <input
              id="tanggalKejadian"
              type="date"
              value={values.tanggalKejadian}
              onChange={(e) => setField("tanggalKejadian", e.target.value)}
              className={inputClass}
            />
          </Field>

          <div className="md:col-span-2">
            <Field label={t("form.subjek")} htmlFor="subjek" required error={errors.subjek}>
              <input
                id="subjek"
                type="text"
                placeholder={t("form.subjek.placeholder")}
                value={values.subjek}
                onChange={(e) => setField("subjek", e.target.value)}
                className={cn(inputClass, errors.subjek && "border-red-500/60 focus:border-red-500")}
                aria-invalid={!!errors.subjek}
                aria-describedby={errors.subjek ? "subjek-error" : undefined}
              />
            </Field>
          </div>

          <div className="md:col-span-2">
            <Field label={t("form.deskripsi")} htmlFor="deskripsi" required error={errors.deskripsi}>
              <textarea
                id="deskripsi"
                rows={5}
                placeholder={t("form.deskripsi.placeholder")}
                value={values.deskripsi}
                onChange={(e) => setField("deskripsi", e.target.value)}
                className={cn(
                  inputClass,
                  "resize-none",
                  errors.deskripsi && "border-red-500/60 focus:border-red-500",
                )}
                aria-invalid={!!errors.deskripsi}
                aria-describedby={errors.deskripsi ? "deskripsi-error" : undefined}
              />
            </Field>
          </div>

          <div className="md:col-span-2">
            <Field label={t("form.lampiran")} htmlFor="lampiran" error={errors.lampiran}>
              <input
                id="lampiran"
                type="file"
                accept="image/jpeg,image/png,application/pdf"
                onChange={handleFile}
                className="block w-full text-sm text-neutral-500 file:mr-4 file:rounded-full file:border-0 file:bg-[#C9A87C]/10 file:px-5 file:py-2.5 file:text-sm file:font-semibold file:text-[#B08D57] hover:file:bg-[#C9A87C]/20 dark:text-neutral-400"
                aria-invalid={!!errors.lampiran}
                aria-describedby={errors.lampiran ? "lampiran-error" : undefined}
              />
            </Field>
            <p className="mt-2 text-xs text-neutral-400">
              {t("form.lampiran.hint")}
            </p>
          </div>

          <div className="md:col-span-2">
            <label className="flex cursor-pointer items-start gap-3 text-sm text-neutral-600 dark:text-neutral-300">
              <input
                type="checkbox"
                checked={values.setuju}
                onChange={(e) => setField("setuju", e.target.checked)}
                className="mt-0.5 size-4 accent-[#C9A87C]"
              />
              <span>
                {t("form.setuju")}
              </span>
            </label>
            {errors.setuju && (
              <p id="setuju-error" role="alert" className="mt-2 text-xs text-red-500">
                {errors.setuju}
              </p>
            )}
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A87C] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#B08D57] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> {t("form.submitting")}
                </>
              ) : (
                t("form.submit")
              )}
            </button>
            {submitError && (
              <p role="alert" className="mt-3 text-sm text-red-500">
                {submitError}
              </p>
            )}
          </div>
        </div>
      </form>
      </div>
    </div>
  );
}
