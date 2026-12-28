"use client";
import { useState, useEffect, useRef } from "react";
import {
  Heart,
  Search,
  ArrowRight,
  ChevronLeft,
  LayoutGrid,
  BookOpen,
  Leaf,
  Info,
  Truck,
  ChevronRight,
  Globe,
  ShoppingBag,
  X,
  MessageCircle,
  Plus,
  Minus,
  Sun,
  Moon,
  Droplet,
  Package,
  Send,
} from "lucide-react";
import { products as list } from "./data";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
const money = (x: number) => "Rp" + (1000 * x).toLocaleString("id-ID");
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
const wa = /^[1-9]\d{7,14}$/.test(phone) ? "https://wa.me/" + phone : "";
const pdf = "/51LAB.pdf";
function Photo({ i }: { i: number }) {
  return (
    <div className={"photo p" + (i + 1)}>
      <img src={"/p-00" + (i + 1) + ".jpg"} alt={list[i][1]} />
    </div>
  );
}
export default function Shop({
  index = -1,
  campaign,
}: {
  index?: number;
  campaign?: string[];
}) {
  const [en, E] = useState(false),
    [night, N] = useState(false),
    [bag, B] = useState(list.map(() => 0)),
    [ready, R] = useState(false),
    [loading, L] = useState(false);
  const [q, Q] = useState(""),
    [cat, C] = useState(0),
    [liked, F] = useState<string[]>([]),
    [favorites, V] = useState(false);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.favorites || "[]");
      if (Array.isArray(stored))
        F(list.map((p) => p[0]).filter((id) => stored.includes(id)));
    } catch {}
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.favorites = JSON.stringify(liked);
      } catch {}
  }, [liked, ready]);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      E(localStorage.lang === "en");
      const data = JSON.parse(localStorage.cart || "[]");
      B(
        list.map((_, i) =>
          Number.isInteger(data[i]) && data[i] > 0 && data[i] <= 99
            ? data[i]
            : 0,
        ),
      );
      if (
        index < 0 &&
        !sessionStorage.seen &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        L(true);
        sessionStorage.seen = "1";
      }
    } catch {}
    R(true);
    const timer = setTimeout(() => L(false), 900);
    return () => clearTimeout(timer);
  }, [index]);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "id";
    if (ready)
      try {
        localStorage.cart = JSON.stringify(bag);
        localStorage.lang = document.documentElement.lang;
      } catch {}
  }, [bag, en, ready]);
  useEffect(() => {
    if (index >= 0) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const scroll = {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      };
      gsap.to(".still", {
        yPercent: -9,

        scrollTrigger: scroll,
      });
      gsap.utils.toArray<HTMLElement>("details").forEach((el) =>
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.75,
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        }),
      );
    });
    return () => mm.revert();
  }, [index]);
  const t = (a: string, b: string) => (en ? b : a);
  const change = (i: number, n: number) =>
    B((old) =>
      old.map((v, j) => (j === i ? Math.min(99, Math.max(0, v + n)) : v)),
    );
  const add = (i: number) => {
    change(i, 1);
    dialog.current?.showModal();
  };
  const total = list.reduce((s, p, i) => s + p[2] * bag[i], 0);
  const message = [
    t(
      "Halo FIFTYONE LAB, saya mau pesan",
      "Hello FIFTYONE LAB, I would like to order",
    ),
    ...list.flatMap((p, i) =>
      bag[i] ? [p[1] + " × " + bag[i] + " — " + money(p[2] * bag[i])] : [],
    ),
    "Total " + money(total),
  ].join("\n");
  const categories = [
    t("Semua", "All"),
    "Cleanser",
    "Serum",
    t("Pelembap", "Moisturizer"),
    "Sunscreen",
  ];
  const groups = [1, 3, 2, 2, 4];
  const shown = list
    .map((p, i) => i)
    .filter(
      (i) =>
        (!favorites || liked.includes(list[i][0])) &&
        (!cat || groups[i] === cat) &&
        (
          list[i].join(" ") +
          " " +
          categories[groups[i]] +
          " " +
          [
            "sabun wajah",
            "moisturizer",
            "vitamin c",
            "niacinamide",
            "tabir surya",
          ][i]
        )
          .toLowerCase()
          .includes(q.toLowerCase().trim()),
    );
  const go = () =>
    requestAnimationFrame(() =>
      document.getElementById("collection")?.scrollIntoView(),
    );
  const reset = () => {
    Q("");
    C(0);
    V(false);
  };
  const [slide, setSlide] = useState(0);
  const feature = [0, 3, 4][slide];
  const featured = list[feature];
  const icons = [LayoutGrid, Leaf, BookOpen, Info, Truck];
  const nav = [
    ["collection", t("Produk", "Products")],
    ["ingredients", t("Kandungan", "Ingredients")],
    ["ritual", t("Rutinitas", "Routine")],
    ["about", t("Tentang kami", "About")],
    ["order", t("Cara pesan", "How to order")],
  ];
  const p = list[index],
    bagTitle = t("Tas belanja", "Shopping bag"),
    label = t("Tambah ke tas", "Add to bag");
  return (
    <>
      {loading && (
        <div className="splash">
          <Droplet />
          51 LAB<small>Loading…</small>
        </div>
      )}
      <header>
        <div className="bar">
          <a className="logo" href="/">
            FIFTYONE<span>LAB</span>
          </a>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              search.current?.blur();
              go();
            }}
          >
            <Search />
            <input
              type="search"
              ref={search}
              placeholder={t(
                "Cari produk atau kandungan",
                "Search products or ingredients",
              )}
              aria-label={t("Cari produk", "Search products")}
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                C(0);
                V(false);
              }}
            />
            {q && (
              <button aria-label="Search">
                <ChevronRight />
              </button>
            )}
          </form>
          <button onClick={() => E(!en)} aria-label="Indonesia / English">
            <Globe />
            {en ? "EN" : "ID"}
          </button>
          <button
            aria-label={t("Favorit", "Wishlist")}
            aria-pressed={favorites}
            onClick={() => {
              Q("");
              C(0);
              V(!favorites);
              go();
            }}
          >
            <Heart fill={favorites ? "currentColor" : "none"} />
            {liked.length || ""}
          </button>
          <button
            aria-label={bagTitle}
            onClick={() => dialog.current?.showModal()}
          >
            <ShoppingBag />
            {bag.reduce((s, v) => s + v, 0)}
          </button>
        </div>{" "}
        <nav>
          {nav.map(([id, name], i) => {
            const Icon = icons[i];
            return (
              <a
                key={id}
                href={"/#" + id}
                onClick={() => {
                  if (!i) reset();
                }}
              >
                <Icon />
                {name}
              </a>
            );
          })}
        </nav>
      </header>
      <main>
        {p ? (
          <section className="split detail">
            <Photo i={index} />
            <div>
              <a href="/#collection">← {t("Semua produk", "All products")}</a>
              <h1>{p[1]}</h1>
              {money(p[2])} · {p[3]} ml<p>{p[en ? 6 : 5]}</p>
              <small>{t("Kandungan utama", "Key ingredients")}</small>
              <p>{p[4]}</p>
              <button className="btn" onClick={() => add(index)}>
                {label}
                <Plus />
              </button>
            </div>
          </section>
        ) : (
          <div className="hero">
            <div className="stage">
              <div className="copy" aria-live="polite">
                <small>
                  {
                    [
                      t("Pembersih wajah", "Facial cleanser"),
                      t("Serum wajah", "Face serum"),
                      t("Perlindungan UV", "UV protection"),
                    ][slide]
                  }
                  　 /　{featured[3]} ml
                </small>
                <h1>
                  {(slide === 0 && campaign?.[Number(en)]) || featured[1]}
                </h1>
                <p>{featured[en ? 6 : 5]}</p>
                <a className="btn" href={"/products/" + featured[0]}>
                  {t("Lihat produk", "View product")}
                  <ArrowRight />
                </a>
              </div>
              <div className="still">
                <div key={slide} className="pack">
                  <Photo i={feature} />
                </div>
              </div>
              <div className="controls">
                <button
                  aria-label={t("Sebelumnya", "Previous")}
                  onClick={() => setSlide((slide + 2) % 3)}
                >
                  <ChevronLeft />
                </button>
                <span>0{slide + 1}　/　03</span>
                <button
                  aria-label={t("Berikutnya", "Next")}
                  onClick={() => setSlide((slide + 1) % 3)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        )}
        <section id="collection">
          <div className="heading">
            <h2>
              {favorites
                ? t("Favorit saya", "My wishlist")
                : q
                  ? t("Hasil pencarian", "Search results")
                  : t("Koleksi skincare", "Skincare collection")}
            </h2>
            <span>
              {shown.length} {t("produk", "products")}
            </span>
          </div>
          <div className="filters">
            {categories.map((v, i) => (
              <button key={v} aria-pressed={cat === i} onClick={() => C(i)}>
                {v}
              </button>
            ))}
          </div>
          {!shown.length && (
            <div className="empty">
              {favorites && !liked.length
                ? t(
                    "Tekan ikon hati untuk menyimpan produk.",
                    "Tap a heart to save products.",
                  )
                : t("Produk tidak ditemukan.", "No matches found.")}
              <button onClick={reset}>
                {t("Lihat semua produk", "Show all products")}
              </button>
            </div>
          )}
          <div className="grid">
            {shown.map((i) => {
              const [slug, name, price, size] = list[i],
                saved = liked.includes(slug);
              return (
                <article key={slug}>
                  <button
                    className="like"
                    aria-label={t("Favorit ", "Save ") + name}
                    aria-pressed={saved}
                    onClick={() =>
                      F(
                        saved
                          ? liked.filter((x) => x !== slug)
                          : [...liked, slug],
                      )
                    }
                  >
                    <Heart fill={saved ? "currentColor" : "none"} />
                  </button>
                  <a href={"/products/" + slug}>
                    <Photo i={i} />

                    <h3>{name}</h3>
                    <span>{size} ml</span>
                  </a>
                  <strong>{money(price)}</strong>
                  <button
                    className="plus"
                    aria-label={label + " " + name}
                    onClick={() => add(i)}
                  >
                    <Plus />
                    {t("Tambah ke tas", "Add to bag")}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
        {!p && (
          <>
            <section id="ingredients" className="split blue">
              <div>
                <small>{t("Formula", "Formula")}</small>
                <h2>{t("Kenali kandungannya", "Inside the formulas")}</h2>
                <Photo i={3} />
              </div>
              <div>
                {list.map(([slug, name, , , ingredient, id, eng]) => (
                  <details key={slug}>
                    <summary>{ingredient}</summary>
                    <p>{en ? eng : id}</p>
                    <a href={"/products/" + slug}>{name} ↗</a>
                  </details>
                ))}
              </div>
            </section>
            <section id="ritual">
              <small>{t("Panduan", "Guide")}</small>
              <h2>{t("Rutinitas kulitmu", "Your routine")}</h2>
              <div className="actions">
                {[false, true].map((v) => (
                  <button
                    key={String(v)}
                    aria-pressed={night === v}
                    onClick={() => N(v)}
                  >
                    {v ? (
                      <>
                        <Moon />
                        {t("Malam", "Night")}
                      </>
                    ) : (
                      <>
                        <Sun />
                        {t("Pagi", "Morning")}
                      </>
                    )}
                  </button>
                ))}
              </div>
              {[
                t("Bersihkan", "Cleanse"),
                t("Pilih satu serum", "Choose one serum"),
                t("Lembapkan", "Moisturize"),
                t("Lindungi", "Protect"),
              ]
                .slice(0, night ? 3 : 4)
                .map((s, i) => (
                  <div className="row" key={s}>
                    0{i + 1}
                    <h3>{s}</h3>
                    <div>
                      {[[0], [2, 3], [1], [4]][i].map((j) => (
                        <a key={j} href={"/products/" + list[j][0]}>
                          {list[j][1]} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
            </section>
            <section className="split blue" id="about">
              <img width="100%" src="/banner.webp" alt="FIFTYONE LAB" />
              <div>
                <small>FIFTYONE LAB</small>
                <h2>{t("Tentang kami", "About us")}</h2>
                <p>
                  {t(
                    "Kami merancang lima produk untuk empat langkah sederhana. Mulai dengan pembersih, pilih serum sesuai kebutuhan kulitmu, lalu gunakan pelembap dan tambahkan pelindung matahari di pagi hari.",
                    "Our five products fit into four simple steps. Start with a cleanser, choose a serum for your skin, then moisturize and finish with sun care in the morning.",
                  )}
                </p>
                <div className="actions">
                  <a className="btn" href={pdf} target="_blank">
                    {t("Buka katalog", "View catalog")} ↗
                  </a>
                  <a href={pdf} download>
                    {t("Unduh PDF", "Download PDF")} ↓
                  </a>
                </div>
              </div>
            </section>
            <section id="order">
              <small>WhatsApp</small>
              <h2>{t("Cara pesan", "How to order")}</h2>
              <div className="actions">
                {[
                  <ShoppingBag key="1" />,
                  <Send key="2" />,
                  <Package key="3" />,
                ].map((icon, i) => (
                  <p key={i}>
                    {icon}　
                    {
                      [
                        t(
                          "Tambahkan produk ke tas",
                          "Add products to your bag",
                        ),
                        t(
                          "Cek jumlah dan kirim pesanan via WhatsApp",
                          "Review quantities and send via WhatsApp",
                        ),
                        t(
                          "Konfirmasi pengiriman dengan admin",
                          "Confirm shipping with our team",
                        ),
                      ][i]
                    }
                  </p>
                ))}
              </div>
              <button
                className="btn"
                onClick={() => dialog.current?.showModal()}
              >
                {bagTitle}
                <ShoppingBag />
              </button>
            </section>
          </>
        )}
      </main>
      <footer>
        © FIFTYONE LAB <a href={pdf}> {t("Katalog", "Catalog")} PDF ↗</a>
        {wa && <a href={wa}>WhatsApp</a>}
        {process.env.NEXT_PUBLIC_INSTAGRAM_URL?.startsWith(
          "https://www.instagram.com/",
        ) && <a href={process.env.NEXT_PUBLIC_INSTAGRAM_URL}>Instagram</a>}
      </footer>
      <a aria-label="WhatsApp" className="chat" href={wa || "/#order"}>
        <MessageCircle />
      </a>
      <dialog ref={dialog} aria-label={bagTitle}>
        <button
          style={{ float: "right" }}
          aria-label={t("Tutup", "Close")}
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h3>{bagTitle}</h3>
        {total ? (
          <>
            {list.map((item, i) =>
              bag[i] ? (
                <div className="line" key={i}>
                  {item[1]}
                  <p>{money(item[2] * bag[i])}</p>
                  <div className="actions">
                    <button
                      aria-label={"− " + item[1]}
                      onClick={() => change(i, -1)}
                    >
                      <Minus />
                    </button>
                    {bag[i]}
                    <button
                      aria-label={"+ " + item[1]}
                      onClick={() => change(i, 1)}
                    >
                      <Plus />
                    </button>
                  </div>
                </div>
              ) : null,
            )}
            <h3>Total {money(total)}</h3>
            {wa ? (
              <a
                className="btn"
                href={wa + "?text=" + encodeURIComponent(message)}
              >
                {t("Pesan via WhatsApp", "Order via WhatsApp")}
              </a>
            ) : (
              <>
                <p>
                  {t(
                    "WhatsApp belum tersedia. Salin pesanan untuk menyimpannya.",
                    "WhatsApp is unavailable. Copy your order to save it.",
                  )}
                </p>
                <textarea
                  readOnly
                  value={message}
                  onFocus={(e) => e.target.select()}
                />
              </>
            )}
          </>
        ) : (
          <p>{t("Tasmu masih kosong.", "Your bag is empty.")}</p>
        )}
      </dialog>
    </>
  );
}
