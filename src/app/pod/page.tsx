import Link from "next/link";
import { blocksToText } from "@/lib/content";
import { shortDate, sydneyToday } from "@/lib/weeks";
import { APPRENTICESHIP_DETAILS } from "@/data/apprenticeship";
import type { ContentBlock } from "@/data/types";
import {
  addDiscountCode,
  addTicket,
  addVariant,
  deleteTicket,
  deleteVariant,
  deleteWorkshop,
  duplicateWorkshop,
  moveWorkshop,
  saveDeliveryOption,
  savePromo,
  saveProduct,
  saveTicket,
  saveVariant,
  saveWorkshop,
  setDiscountCodeActive,
} from "./actions";
import { NewCodeFields } from "./discount-code-fields";
import { PodForm } from "./pod-form";
import { SaveOnTick } from "./save-on-tick";
import { PodNav } from "./pod-nav";
import { logOut } from "./login/actions";
import { getSession } from "./session";
import { ShopSections, type ShopSection } from "./shop-sections";

const byPosition = <T extends { position: number }>(rows: T[]) => [...rows].sort((a, b) => a.position - b.position);

export default async function PodPage() {
  const { supabase, email, isAdmin } = await getSession();

  if (!isAdmin) {
    return (
      <div className="max-w-xl">
        <h1 className="font-script text-6xl text-gold">The Pod</h1>
        <p className="mt-6 text-xl">
          {email ?? "This account"} doesn’t have access to the Pod yet.
        </p>
        <SignOut />
      </div>
    );
  }

  const [products, workshops, delivery, promo, codes, codeUses] = await Promise.all([
    supabase
      .from("products")
      .select(
        "id, slug, title, description, is_published, available_until, subheading, option_name, ingredients_note, options:product_variants(id, label, price, sold_out, ingredients, note, position)",
      )
      .order("position"),
    supabase
      .from("workshops")
      .select(
        "id, slug, title, event_date, sold_out, is_published, description, option_name, tickets:workshop_variants(id, label, price, sold_out, position)",
      )
      // The order the website lists them in.
      .order("position")
      .order("created_at", { ascending: false }),
    supabase.from("delivery_options").select("id, name, description, price, free_over, is_active").order("position"),
    supabase.from("site_promo").select("enabled, product_id, strip_text, banner_title, banner_text").maybeSingle(),
    supabase.from("discount_codes").select("code, max_uses, expires_on, is_active").order("created_at", { ascending: false }),
    supabase.from("checkouts").select("discount_code").eq("status", "paid").not("discount_code", "is", null),
  ]);
  if (products.error) throw products.error;
  if (workshops.error) throw workshops.error;
  if (delivery.error) throw delivery.error;
  if (codes.error) throw codes.error;
  if (codeUses.error) throw codeUses.error;
  if (promo.error) throw promo.error;

  const today = sydneyToday();
  // Seasonal products that have finished, and hidden ones, go to the end of the list.
  const productTag = (p: (typeof products.data)[number]) =>
    !p.is_published ? "Hidden" : p.available_until && p.available_until < today ? "Finished" : undefined;
  const productList = [...products.data].sort((a, b) => Number(!!productTag(a)) - Number(!!productTag(b)));

  const sections: ShopSection[] = [
    ...productList.map((product) => {
      const hasIngredients = !!product.ingredients_note;
      const optionName = product.option_name.toLowerCase();
      return {
        id: product.slug,
        group: "Products",
        label: product.title,
        tag: productTag(product),
        content: (
          <article className="space-y-8 rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="text-3xl text-gold">{product.title}</h2>
                <ViewLink href={`/shop/${product.slug}`} />
              </div>

              <PodForm action={saveProduct} submitLabel="Save product">
                <input type="hidden" name="id" value={product.id} />
                <div className="space-y-4">
                  <Field label="Name">
                    <input name="title" defaultValue={product.title} required className="pod-input" />
                  </Field>
                  <Field label="Under the name" hint="Words under the name on its page, in italics. Optional. Leave a blank line between paragraphs.">
                    <textarea name="subheading" defaultValue={product.subheading} rows={4} className="pod-input" />
                  </Field>
                  <Field label="Description" hint="Leave a blank line between paragraphs.">
                    <textarea
                      name="description"
                      defaultValue={blocksToText(product.description as ContentBlock[])}
                      rows={8}
                      className="pod-input"
                    />
                  </Field>
                  <Field label="Last day to order" hint="For seasonal products, e.g. the Christmas bundle. Leave empty to always sell it.">
                    <input type="date" name="available_until" defaultValue={product.available_until ?? ""} className="pod-input" />
                  </Field>
                  <SaveOnTick name="is_published" label="Show on the website" defaultChecked={product.is_published} />
                </div>
              </PodForm>

              <div className="space-y-4">
                <h3 className="eyebrow text-cream/70">{product.option_name}s</h3>
                {byPosition(product.options).map((option) => (
                  <div key={option.id} className="rounded-xl border border-white/10 p-4 sm:p-5">
                    <PodForm action={saveVariant} submitLabel="Save">
                      <input type="hidden" name="id" value={option.id} />
                      <OptionFields
                        optionName={optionName}
                        label={option.label}
                        price={option.price}
                        ingredients={hasIngredients ? (option.ingredients ?? "") : undefined}
                        note={hasIngredients ? (option.note ?? "") : undefined}
                        soldOut={option.sold_out}
                      />
                    </PodForm>
                    <PodForm
                      action={deleteVariant}
                      submitLabel={`Delete ${optionName}`}
                      variant="quiet"
                      confirmMessage={`Delete “${option.label}” from ${product.title}? This can’t be undone.`}
                      className="-mt-1"
                    >
                      <input type="hidden" name="id" value={option.id} />
                    </PodForm>
                  </div>
                ))}

                <div className="rounded-xl border border-dashed border-white/20 p-4 sm:p-5">
                  <p className="eyebrow mb-4 text-cream/70">Add a {optionName}</p>
                  <PodForm action={addVariant} submitLabel={`Add ${optionName}`} resetOnSuccess>
                    <input type="hidden" name="product_id" value={product.id} />
                    <OptionFields optionName={optionName} ingredients={hasIngredients ? "" : undefined} note={hasIngredients ? "" : undefined} />
                  </PodForm>
                </div>
              </div>
            </article>
        ),
      };
    }),
    ...workshops.data.map((workshop, index) => ({
      id: workshop.id,
      group: "Workshops",
      label: workshop.event_date ? shortDate(workshop.event_date) : workshop.title,
      tag: !workshop.is_published ? "Hidden" : workshop.event_date && workshop.event_date < today ? "Past" : workshop.sold_out ? "Sold out" : undefined,
      content: (
        <div className="space-y-6">
          <article className="space-y-8 rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-3xl text-gold">
                {workshop.title}
                {!workshop.is_published && <span className="eyebrow ml-3 align-middle text-cream/70">Hidden</span>}
              </h2>
              <div className="flex flex-wrap items-center gap-4">
                <MoveButtons id={workshop.id} first={index === 0} last={index === workshops.data.length - 1} />
                {workshop.is_published && <ViewLink href={`/workshops/${workshop.slug}`} />}
              </div>
            </div>

            <PodForm action={saveWorkshop} submitLabel="Save workshop">
              <input type="hidden" name="id" value={workshop.id} />
              <div className="space-y-4">
                <Field label="Name">
                  <input name="title" defaultValue={workshop.title} required className="pod-input" />
                </Field>
                <Field label="Date">
                  <input type="date" name="event_date" defaultValue={workshop.event_date ?? ""} className="pod-input sm:max-w-xs" />
                </Field>
                <Field label="Description" hint="Leave a blank line between paragraphs. Start lines with “- ” for bullet points.">
                  <textarea
                    name="description"
                    defaultValue={blocksToText(workshop.description as ContentBlock[])}
                    rows={12}
                    className="pod-input"
                  />
                </Field>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  <Checkbox name="sold_out" label="Sold out" defaultChecked={workshop.sold_out} />
                  <SaveOnTick name="is_published" label="Show on the website" defaultChecked={workshop.is_published} />
                </div>
              </div>
            </PodForm>

            <div className="space-y-4">
              <h3 className="eyebrow text-cream/70">{workshop.option_name}s</h3>
              {byPosition(workshop.tickets).map((ticket) => (
                <div key={ticket.id} className="rounded-xl border border-white/10 p-4 sm:p-5">
                  <PodForm action={saveTicket} submitLabel="Save">
                    <input type="hidden" name="id" value={ticket.id} />
                    <OptionFields optionName="ticket" label={ticket.label} price={ticket.price} soldOut={ticket.sold_out} />
                  </PodForm>
                  <PodForm
                    action={deleteTicket}
                    submitLabel="Delete ticket"
                    variant="quiet"
                    confirmMessage={`Delete the “${ticket.label}” ticket? This can’t be undone.`}
                    className="-mt-1"
                  >
                    <input type="hidden" name="id" value={ticket.id} />
                  </PodForm>
                </div>
              ))}
              <div className="rounded-xl border border-dashed border-white/20 p-4 sm:p-5">
                <p className="eyebrow mb-4 text-cream/70">Add a ticket</p>
                <PodForm action={addTicket} submitLabel="Add ticket" resetOnSuccess>
                  <input type="hidden" name="workshop_id" value={workshop.id} />
                  <OptionFields optionName="ticket" />
                </PodForm>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 border-t border-white/10 pt-2">
              <PodForm action={duplicateWorkshop} submitLabel="Copy as a new workshop" variant="quiet">
                <input type="hidden" name="id" value={workshop.id} />
              </PodForm>
              <PodForm
                action={deleteWorkshop}
                submitLabel="Delete workshop"
                variant="quiet"
                confirmMessage={`Delete “${workshop.title}” and its tickets? This can’t be undone.`}
              >
                <input type="hidden" name="id" value={workshop.id} />
              </PodForm>
            </div>
          </article>
          <p className="text-cream/70">
            To add a new date, copy a workshop, choose the copy in the list, change its name, date and description, then tick
            “Show on the website”. Ticking it saves everything straight away. Use ↑ Up and ↓ Down to change the order they show
            on the website.
          </p>
        </div>
      ),
    })),
    {
      id: "apprenticeship",
      group: "Learning",
      label: "Apprenticeship",
      content: (
        <article className="space-y-6 rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl text-gold">Chocolate Apprenticeship</h2>
            <ViewLink href="/apprenticeships" />
          </div>
          <dl className="space-y-4">
            {APPRENTICESHIP_DETAILS.map(([label, value]) => (
              <div key={label}>
                <dt className="eyebrow text-cream/70">{label}</dt>
                <dd className="mt-1 text-xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="text-cream/70">These details are from the website’s page. They can’t be edited here yet.</p>
        </article>
      ),
    },
    {
      id: "delivery",
      group: "Website",
      label: "Delivery",
      content: (
        <section aria-labelledby="delivery-heading" className="space-y-8">
        <h2 id="delivery-heading" className="text-4xl">
          Delivery
        </h2>
        <p className="text-cream/70">The choices customers see in their cart. Workshop tickets don’t need delivery.</p>
        {delivery.data.map((option) => (
          <article key={option.id} className="rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
            <PodForm action={saveDeliveryOption} submitLabel="Save">
              <input type="hidden" name="id" value={option.id} />
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-[1fr_10rem_10rem]">
                  <Field label="Name">
                    <input name="name" defaultValue={option.name} required className="pod-input" />
                  </Field>
                  <Field label="Price ($)">
                    <input
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      defaultValue={Number(option.price).toFixed(2)}
                      required
                      className="pod-input"
                    />
                  </Field>
                  <Field label="Free over ($)">
                    <input
                      type="number"
                      name="free_over"
                      min="0"
                      step="0.01"
                      inputMode="decimal"
                      defaultValue={option.free_over === null ? "" : Number(option.free_over).toFixed(2)}
                      placeholder="Never"
                      className="pod-input"
                    />
                  </Field>
                </div>
                <Field label="Note for customers">
                  <input name="description" defaultValue={option.description} className="pod-input" />
                </Field>
                <Checkbox name="is_active" label="Offer this at checkout" defaultChecked={option.is_active} />
              </div>
            </PodForm>
          </article>
        ))}
      </section>
      ),
    },
    {
      id: "postage-codes",
      group: "Website",
      label: "Postage codes",
      content: (
        <article className="space-y-6 rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
          <div>
            <h2 className="text-3xl text-gold">Free postage codes</h2>
            <p className="mt-1 text-cream/70">
              Give someone a code to type into their cart, and their postage is free. A code is used once the order is paid.
            </p>
          </div>
          {codes.data.length > 0 && (
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {codes.data.map((c) => {
                const uses = codeUses.data.filter((u) => u.discount_code === c.code).length;
                return (
                  <li key={c.code} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
                    <div className={c.is_active ? "" : "opacity-60"}>
                      <p className="font-sans text-lg font-medium tracking-wide">{c.code}</p>
                      <p className="font-sans text-sm text-cream/70">
                        {c.max_uses ? `Used ${uses} of ${c.max_uses}` : `Used ${uses} times, no limit`}
                        {c.expires_on && ` · last day ${shortDate(c.expires_on)}`}
                        {!c.is_active && " · switched off"}
                      </p>
                    </div>
                    <PodForm action={setDiscountCodeActive} submitLabel={c.is_active ? "Switch off" : "Switch on"} variant="quiet" className="-mt-4">
                      <input type="hidden" name="code" value={c.code} />
                      <input type="hidden" name="active" value={c.is_active ? "false" : "true"} />
                    </PodForm>
                  </li>
                );
              })}
            </ul>
          )}
          <PodForm action={addDiscountCode} submitLabel="Add code" resetOnSuccess>
            <NewCodeFields />
          </PodForm>
        </article>
      ),
    },
  ];
  if (promo.data) {
    sections.push({
      id: "promotion",
      group: "Website",
      label: "Promotion",
      tag: promo.data.enabled ? undefined : "Off",
      content: (
        <section aria-labelledby="promo-heading" className="space-y-8">
          <h2 id="promo-heading" className="text-4xl">
            Promotion
          </h2>
          <p className="text-cream/70">
            A red strip across the top of every page and a banner on the home page, for one product. It hides itself once
            the product’s last day to order has passed, or while the product isn’t shown on the website.
          </p>
          <article className="rounded-2xl border border-white/10 bg-cacao-950/40 p-6 sm:p-8">
            <PodForm action={savePromo} submitLabel="Save promotion">
              <div className="space-y-4">
                <Field label="Product">
                  <select name="product_id" defaultValue={promo.data.product_id ?? ""} className="pod-input">
                    <option value="">None</option>
                    {products.data.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Strip across the top" hint="“· Order by …” is added when the product has a last day to order.">
                  <input name="strip_text" defaultValue={promo.data.strip_text} required className="pod-input" />
                </Field>
                <Field label="Banner heading">
                  <input name="banner_title" defaultValue={promo.data.banner_title} required className="pod-input" />
                </Field>
                <Field label="Banner words">
                  <textarea name="banner_text" defaultValue={promo.data.banner_text} rows={3} className="pod-input" />
                </Field>
                <Checkbox name="enabled" label="Show the promotion" defaultChecked={promo.data.enabled} />
              </div>
            </PodForm>
          </article>
        </section>
      ),
    });
  }

  return (
    <div className="space-y-10">
      <header className="space-y-6">
        <div>
          <h1 className="font-script text-6xl text-gold sm:text-7xl">The Pod</h1>
          <p className="mt-2 text-cream/70">
            Changes appear on the website as soon as you save. Signed in as {email}.
          </p>
        </div>
        <PodNav current="/pod" />
      </header>
      <ShopSections sections={sections} />
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block text-cream/70">{label}</span>
      {children}
      {hint && <span className="mt-1.5 block text-base text-cream/70">{hint}</span>}
    </label>
  );
}

function Checkbox({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-3 font-sans text-base">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="h-5 w-5 accent-caramel" />
      {label}
    </label>
  );
}

/** Name, price, optional ingredients and sold-out, for a flavour, size or ticket. */
function OptionFields({
  optionName,
  label = "",
  price,
  ingredients,
  note,
  soldOut,
}: {
  optionName: string;
  label?: string;
  price?: number;
  /** Omit for options without ingredients (sizes, tickets). */
  ingredients?: string;
  /** Omit for options without one. */
  note?: string;
  soldOut?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
        <Field label={`${optionName[0].toUpperCase()}${optionName.slice(1)} name`}>
          <input name="label" defaultValue={label} required className="pod-input" />
        </Field>
        <Field label="Price ($)">
          <input
            type="number"
            name="price"
            min="0"
            step="0.01"
            inputMode="decimal"
            defaultValue={price?.toFixed(2) ?? ""}
            required
            className="pod-input"
          />
        </Field>
      </div>
      {note !== undefined && (
        <Field label="Small note" hint="Shown under the name once it’s chosen, e.g. Currently blood orange & mandarin. Optional.">
          <input name="note" defaultValue={note} className="pod-input" />
        </Field>
      )}
      {ingredients !== undefined && (
        <Field label="Ingredients" hint="Use * for certified organic and ** for ethically sourced.">
          <textarea name="ingredients" defaultValue={ingredients} rows={2} className="pod-input" />
        </Field>
      )}
      {soldOut !== undefined && <Checkbox name="sold_out" label="Sold out" defaultChecked={soldOut} />}
    </div>
  );
}

function ViewLink({ href }: { href: string }) {
  return (
    <Link href={href} target="_blank" className="eyebrow text-cream/70 underline-offset-4 hover:text-gold hover:underline">
      View on website ↗
    </Link>
  );
}

function SignOut() {
  return (
    <form action={logOut} className="mt-6">
      <button type="submit" className="eyebrow rounded-full border border-white/20 px-4 py-2 text-cream/70 hover:border-gold hover:text-gold">
        Sign out
      </button>
    </form>
  );
}

/** Up and down arrows that move a workshop in the website's order. */
function MoveButtons({ id, first, last }: { id: string; first: boolean; last: boolean }) {
  const button =
    "eyebrow rounded-full border border-white/20 px-3 py-1.5 text-cream/70 transition-colors hover:border-gold hover:text-gold disabled:opacity-30 disabled:hover:border-white/20 disabled:hover:text-cream/70";
  return (
    <form action={moveWorkshop} className="flex gap-2">
      <input type="hidden" name="id" value={id} />
      <button type="submit" name="direction" value="up" disabled={first} aria-label="Move up" className={button}>
        ↑ Up
      </button>
      <button type="submit" name="direction" value="down" disabled={last} aria-label="Move down" className={button}>
        ↓ Down
      </button>
    </form>
  );
}
