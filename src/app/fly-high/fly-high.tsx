"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./ss-fly-high.module.css";
import { TABS, type Tab } from "./topics";

const DONE_KEY = "fly-high:done:v1";
const TAB_KEY = "fly-high:tab:v1";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const topicId = (tab: Tab, section: string, topic: string) =>
  `${tab.id}/${slug(section)}/${slug(topic)}`;

const tabIds = (tab: Tab) =>
  tab.sections.flatMap((s) => s.topics.map((t) => topicId(tab, s.title, t)));

const pct = (done: number, total: number) =>
  total === 0 ? 0 : Math.round((done / total) * 100);

export default function FlyHigh() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [activeId, setActiveId] = useState(TABS[0].id);
  const [hideDone, setHideDone] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Read saved progress after mount so server and client markup match.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DONE_KEY) ?? "[]");
      if (Array.isArray(saved)) setDone(new Set(saved));
      const tab = localStorage.getItem(TAB_KEY);
      if (tab && TABS.some((t) => t.id === tab)) setActiveId(tab);
    } catch {
      /* corrupted storage: start fresh */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(DONE_KEY, JSON.stringify([...done]));
  }, [done, loaded]);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(TAB_KEY, activeId);
  }, [activeId, loaded]);

  const stats = useMemo(() => {
    const perTab = new Map<string, { done: number; total: number }>();
    let allDone = 0;
    let allTotal = 0;
    for (const tab of TABS) {
      const ids = tabIds(tab);
      const d = ids.filter((id) => done.has(id)).length;
      perTab.set(tab.id, { done: d, total: ids.length });
      allDone += d;
      allTotal += ids.length;
    }
    return { perTab, allDone, allTotal };
  }, [done]);

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const activeStats = stats.perTab.get(active.id)!;

  const toggle = (id: string) =>
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const resetTab = () => {
    if (!window.confirm(`Clear all progress in "${active.label}"?`)) return;
    const ids = new Set(tabIds(active));
    setDone((prev) => new Set([...prev].filter((id) => !ids.has(id))));
  };

  return (
    <div className={styles.root}>
      <div className={styles.grain} aria-hidden="true" />

      <div className={styles.stage}>
        <span className={`${styles.tick} ${styles.tl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.tr}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.bl}`} aria-hidden="true" />
        <span className={`${styles.tick} ${styles.br}`} aria-hidden="true" />

        <div className={styles.head}>
          <Link className={styles.brand} href="/">
            S Soumyakanta
          </Link>
          <span className={styles.crumb}>
            {stats.allDone}/{stats.allTotal} · {pct(stats.allDone, stats.allTotal)}%
          </span>
        </div>

        <div className={styles.body}>
          <div className={styles.introBlock}>
            <h1 className={styles.title}>Fly High</h1>
            <p className={styles.intro}>
              Road to 2027. Read, then build something small with every topic.
              Primary focus: AI and DSA.
            </p>
            <div className={styles.bar} aria-hidden="true">
              <span style={{ width: `${pct(stats.allDone, stats.allTotal)}%` }} />
            </div>
          </div>

          <div className={styles.tabs} role="tablist" aria-label="Subjects">
            {TABS.map((tab) => {
              const s = stats.perTab.get(tab.id)!;
              const selected = tab.id === active.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  className={`${styles.tab} ${selected ? styles.tabActive : ""}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  {tab.focus && <span className={styles.focusDot} aria-label="Primary focus" />}
                  {tab.label}
                  <span className={styles.tabCount}>{pct(s.done, s.total)}%</span>
                </button>
              );
            })}
          </div>

          <div className={styles.scrollArea} role="tabpanel">
            <div className={styles.panelHead}>
              <div>
                <p className={styles.panelBlurb}>{active.blurb}</p>
                <p className={styles.panelMeta}>
                  {activeStats.done} of {activeStats.total} done
                </p>
              </div>
              <div className={styles.actions}>
                <button className={styles.action} onClick={() => setHideDone((v) => !v)}>
                  {hideDone ? "Show done" : "Hide done"}
                </button>
                <button className={styles.action} onClick={resetTab}>
                  Reset tab
                </button>
              </div>
            </div>

            {active.sections.map((section, i) => {
              const items = section.topics.map((t) => ({
                label: t,
                id: topicId(active, section.title, t),
              }));
              const sDone = items.filter((it) => done.has(it.id)).length;
              const visible = hideDone ? items.filter((it) => !done.has(it.id)) : items;
              return (
                <section key={section.title} className={styles.section}>
                  <h2 className={styles.sectionTitle}>
                    <span className={styles.sectionIndex}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.title}
                    <span className={styles.sectionCount}>
                      {sDone}/{items.length}
                    </span>
                  </h2>
                  {visible.length === 0 ? (
                    <p className={styles.allDone}>All done ✓</p>
                  ) : (
                    <ul className={styles.list}>
                      {visible.map((it) => {
                        const checked = done.has(it.id);
                        return (
                          <li key={it.id}>
                            <label className={`${styles.item} ${checked ? styles.itemDone : ""}`}>
                              <input
                                type="checkbox"
                                className={styles.check}
                                checked={checked}
                                onChange={() => toggle(it.id)}
                              />
                              <span>{it.label}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              );
            })}

            <p className={styles.note}>
              Progress is saved in this browser only (localStorage).
            </p>

            <div className={styles.back}>
              <Link className={styles.backLink} href="/">
                &larr; Back home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
