"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ShoppingBag,
  Menu,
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
export default function Shop({ index = -1 }: { index?: number }) {
  const [en, E] = useState(false),
    [open, O] = useState(false),
    [night, N] = useState(false),
    [bag, B] = useState(list.map(() => 0)),
    [ready, R] = useState(false),
    [loading, L] = useState(false);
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
    const timer = setTimeout(() => L(false), 1650);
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
        yPercent: -14,
        filter: "blur(9px)",
        scrollTrigger: scroll,
      });
      gsap.to(".wave", {
        scaleY: 3,
        transformOrigin: "bottom",
        scrollTrigger: scroll,
      });
      gsap.utils
        .toArray<HTMLElement>("article,section h2,details")
        .forEach((el) =>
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
        <a className="logo" href="/">
          FIFTYONE LAB
        </a>
        <nav className={open ? "on" : ""}>
          {nav.map(([id, name]) => (
            <a key={id} href={"/#" + id} onClick={() => O(false)}>
              {name}
            </a>
          ))}
        </nav>
        <button onClick={() => E(!en)} aria-label="Indonesia / English">
          {en ? "EN" : "ID"} ⇄
        </button>
        <button
          aria-label={bagTitle}
          onClick={() => dialog.current?.showModal()}
        >
          <ShoppingBag />
          {bag.reduce((s, v) => s + v, 0)}
        </button>
        <button
          className="menu"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => O(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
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
            <div className="copy">
              <small>✳　THE SCIENCE OF GLOW</small>
              <h1>
                {en ? (
                  <>
                    Healthy skin.
                    <br />
                    Beautiful
                    <br />
                    <em>beginnings.</em>
                  </>
                ) : (
                  <>
                    Kulit sehat,
                    <br />
                    awal yang
                    <br />
                    <em>indah.</em>
                  </>
                )}
              </h1>
              <p>
                {t(
                  "Temukan rangkaian perawatan yang sesuai dengan kebutuhan kulitmu, dari pagi hingga malam.",
                  "Find the right skincare for your daily routine, from morning to night.",
                )}
              </p>
              <a className="btn" href="#collection">
                {t("Jelajahi koleksi", "Explore collection")}
                <ArrowUpRight />
              </a>
            </div>
            <div className="still">
              <img src="/p-000.jpg" alt="FIFTYONE LAB" />
            </div>
            <div className="wave" />
          </div>
        )}
        <section id="collection">
          <small>01　/　FIFTYONE LAB</small>
          <h2>{t("Koleksi harian", "Daily essentials")}</h2>
          <div className="grid">
            {list.map(([slug, name, price, size], i) => (
              <article key={slug}>
                <a href={"/products/" + slug}>
                  <Photo i={i} />
                  <h3>{name}</h3>
                </a>
                <button
                  className="plus"
                  aria-label={label + " " + name}
                  onClick={() => add(i)}
                >
                  <Plus />
                </button>
                {money(price)} · {size} ml
              </article>
            ))}
          </div>
        </section>
        {!p && (
          <>
            <section id="ingredients" className="split blue">
              <div>
                <small>02　/　{t("Formula", "Formula")}</small>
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
              <small>03　/　{t("Panduan", "Guide")}</small>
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
                <small>04　/　FIFTYONE LAB</small>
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
              <small>05　/　WhatsApp</small>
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
