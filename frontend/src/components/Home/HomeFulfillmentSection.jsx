import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRightOutlined,
  InboxOutlined,
  ThunderboltOutlined,
  ShopOutlined,
  RightOutlined,
} from "@ant-design/icons";
import "./HomeFulfillmentSection.css";

const CORRIDORS = [
  { id: "us", label: "🇺🇸 USA" },
  { id: "eu", label: "🇪🇺 EU & UK" },
  { id: "me", label: "🇦🇪 GCC" },
  { id: "sea", label: "🇻🇳 SEA" },
];

export default function HomeFulfillmentSection() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || "en";
  const navigate = useNavigate();
  const [activeLane, setActiveLane] = useState("us");

  const solutions = t("homeFulfillment.solutions", { returnObjects: true });
  const pipelineSteps = t("homeFulfillment.pipelineSteps", {
    returnObjects: true,
  });
  const stats = t("homeFulfillment.stats", { returnObjects: true });

  const iconMap = {
    pod: <InboxOutlined />,
    dropship: <ThunderboltOutlined />,
    ops: <ShopOutlined />,
  };

  const routeMap = {
    pod: `/${lang}/fulfillment`,
    dropship: `/${lang}/fulfillment`,
    ops: `/${lang}/service/store-operations`,
  };

  const laneData = {
    name: t(`fulfillmentPage.laneConsole.lanes.${activeLane}.name`),
    transit: t(`fulfillmentPage.laneConsole.lanes.${activeLane}.transit`),
    carrier: t(`fulfillmentPage.laneConsole.lanes.${activeLane}.carrier`),
    customs: t(`fulfillmentPage.laneConsole.lanes.${activeLane}.customs`),
    route: t(`fulfillmentPage.laneConsole.lanes.${activeLane}.route`),
  };

  return (
    <section id="home-fulfillment-root">
      <div className="hf-container">
        <div className="hf-grid">
          {/* Left: Concise Value Prop + 3 Core Solutions + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="hf-eyebrow">
              <span className="hf-pulse-dot" />
              <span>{t("homeFulfillment.eyebrow")}</span>
            </div>

            <h2 className="hf-headline">{t("homeFulfillment.headline")}</h2>
            <p className="hf-subtitle">{t("homeFulfillment.subtitle")}</p>

            <div className="hf-solutions-list">
              {Array.isArray(solutions) &&
                solutions.map((item) => (
                  <div
                    key={item.key}
                    className="hf-solution-row"
                    onClick={() => navigate(routeMap[item.key])}
                  >
                    <div className="hf-solution-left">
                      <div className="hf-solution-icon">
                        {iconMap[item.key] || <InboxOutlined />}
                      </div>
                      <div>
                        <div className="hf-solution-title-row">
                          <span className="hf-solution-title">{item.title}</span>
                          <span className="hf-solution-tag">{item.tag}</span>
                        </div>
                        <p className="hf-solution-desc">{item.desc}</p>
                      </div>
                    </div>
                    <RightOutlined className="hf-row-arrow" />
                  </div>
                ))}
            </div>

            <div className="hf-actions">
              <Link to={`/${lang}/fulfillment`} className="hf-btn-primary">
                <span>{t("homeFulfillment.primaryCta")}</span>
                <ArrowRightOutlined />
              </Link>
              <Link
                to={`/${lang}/service/store-operations`}
                className="hf-btn-secondary"
              >
                <span>{t("homeFulfillment.secondaryCta")}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right: Interactive Compact Network & Pipeline Console */}
          <motion.div
            className="hf-console-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="hf-console-topbar">
              <div className="hf-topbar-left">
                <div className="hf-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="hf-console-title">
                  {t("homeFulfillment.consoleTitle")}
                </span>
              </div>
              <span className="hf-sla-badge">
                {t("homeFulfillment.consoleBadge")}
              </span>
            </div>

            <div className="hf-console-body">
              {/* 4-Region Switcher */}
              <div className="hf-corridor-pills">
                {CORRIDORS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`hf-corridor-btn ${
                      activeLane === c.id ? "active" : ""
                    }`}
                    onClick={() => setActiveLane(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Active Corridor Readout */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLane}
                  className="hf-lane-readout"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="hf-lane-top">
                    <span className="hf-lane-name">{laneData.name}</span>
                    <span className="hf-lane-transit">{laneData.transit}</span>
                  </div>
                  <div className="hf-lane-route">{laneData.route}</div>
                  <div className="hf-lane-meta">
                    <div>
                      <strong>
                        {t("fulfillmentPage.laneConsole.labels.carrier")}
                      </strong>
                      <span>{laneData.carrier}</span>
                    </div>
                    <div>
                      <strong>
                        {t("fulfillmentPage.laneConsole.labels.customs")}
                      </strong>
                      <span>{laneData.customs}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* 6-Step Fulfillment Flow */}
              <div className="hf-pipeline-box">
                <div className="hf-pipeline-label">
                  {t("homeFulfillment.pipelineTitle")}
                </div>
                <div className="hf-pipeline-steps">
                  {Array.isArray(pipelineSteps) &&
                    pipelineSteps.map((step, idx) => (
                      <div key={idx} className="hf-pipe-chip">
                        <span className="hf-pipe-num">0{idx + 1}</span>
                        <span>{step}</span>
                      </div>
                    ))}
                </div>
              </div>

              {/* 3 Key SLA Metrics */}
              <div className="hf-stats-row">
                {Array.isArray(stats) &&
                  stats.map((st, idx) => (
                    <div key={idx} className="hf-stat-box">
                      <div className="hf-stat-val">{st.val}</div>
                      <div className="hf-stat-lbl">{st.lbl}</div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
