import React, { useState } from "react";
import { Button } from "antd";
import {
  ArrowRightOutlined,
  PhoneOutlined,
  CheckCircleFilled,
  SettingOutlined,
  SyncOutlined,
  RiseOutlined,
  CustomerServiceOutlined,
  GlobalOutlined,
} from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "./OperationsServiceView.css";

const PRIMARY = "#1464C4";
const NAVY = "#0A2540";

const MODULE_TABS = [
  { key: "setup", icon: <SettingOutlined /> },
  { key: "inventory", icon: <SyncOutlined /> },
  { key: "growth", icon: <RiseOutlined /> },
  { key: "support", icon: <CustomerServiceOutlined /> },
];

export default function OperationsServiceView() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || "vi";
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("setup");

  const metrics = [
    {
      val: t("fulfillmentPage.omnichannelSection.metrics.stat1Val"),
      lbl: t("fulfillmentPage.omnichannelSection.metrics.stat1Lbl"),
    },
    {
      val: t("fulfillmentPage.omnichannelSection.metrics.stat2Val"),
      lbl: t("fulfillmentPage.omnichannelSection.metrics.stat2Lbl"),
    },
    {
      val: t("fulfillmentPage.omnichannelSection.metrics.stat3Val"),
      lbl: t("fulfillmentPage.omnichannelSection.metrics.stat3Lbl"),
    },
    {
      val: t("fulfillmentPage.omnichannelSection.metrics.stat4Val"),
      lbl: t("fulfillmentPage.omnichannelSection.metrics.stat4Lbl"),
    },
  ];

  const activeModule = t(
    `fulfillmentPage.omnichannelSection.modules.${activeTab}`,
    { returnObjects: true }
  );

  const highlights = Array.isArray(activeModule?.highlights)
    ? activeModule.highlights
    : [];

  const workflowSteps = t("servicePage.operations.workflowSteps", {
    returnObjects: true,
  });
  const bridgePillars = t("servicePage.operations.fulfillmentBridge.pillars", {
    returnObjects: true,
  });

  const renderMockupContent = () => {
    const mockup = activeModule?.mockup || {};

    if (activeTab === "setup") {
      return (
        <>
          <div className="ops-mockup-panel">
            <div className="ops-score-row">
              <span style={{ fontSize: 12.5, fontWeight: 700, color: "#475569" }}>
                {mockup.scoreLabel}
              </span>
              <span className="ops-score-val">{mockup.scoreVal}</span>
            </div>
            <div className="ops-progress-track">
              <motion.div
                className="ops-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: "98%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 12,
                color: "#64748b",
              }}
            >
              <span>{mockup.statusText}</span>
              <span className="ops-pill-blue">{mockup.channelsActive}</span>
            </div>
          </div>

          <div className="ops-mockup-panel">
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 700,
                color: NAVY,
                marginBottom: 4,
              }}
            >
              {mockup.recentItem}
            </div>
            <div style={{ fontSize: 12, color: "#64748b" }}>
              {mockup.recentCategory}
            </div>
            <div className="ops-tag-row">
              <span className="ops-mini-tag">{mockup.tagSeo}</span>
              <span className="ops-mini-tag">{mockup.tagMedia}</span>
              <span className="ops-mini-tag">{mockup.tagAlgorithm}</span>
            </div>
          </div>
        </>
      );
    }

    if (activeTab === "inventory") {
      const channels = Array.isArray(mockup.channels) ? mockup.channels : [];
      return (
        <>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span style={{ fontSize: 12.5, fontWeight: 700, color: NAVY }}>
              {mockup.warehouseLabel}
            </span>
            <span className="ops-pill-blue">{mockup.syncLatency}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {channels.map((ch, idx) => (
              <div key={idx} className="ops-channel-row">
                <div>
                  <div className="ops-channel-name">{ch.name}</div>
                  <div className="ops-channel-orders">{ch.orders}</div>
                </div>
                <span className="ops-pill-blue">{ch.status}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 6,
              borderTop: "1px dashed #cbd5e1",
              fontSize: 12.5,
              fontWeight: 700,
              color: PRIMARY,
            }}
          >
            <span>24/7 Auto-Dispatch</span>
            <span>{mockup.totalDispatched}</span>
          </div>
        </>
      );
    }

    if (activeTab === "growth") {
      const stats = Array.isArray(mockup.channelsStats)
        ? mockup.channelsStats
        : [];
      return (
        <>
          <div className="ops-growth-kpis">
            <div className="ops-growth-kpi">
              <strong>{mockup.roasMetric}</strong>
              <span style={{ fontSize: 11.5, color: "#64748b", fontWeight: 600 }}>
                Blended Ads ROAS
              </span>
            </div>
            <div className="ops-growth-kpi">
              <strong style={{ color: "#EA580C" }}>{mockup.revenueMetric}</strong>
              <span style={{ fontSize: 11.5, color: "#64748b", fontWeight: 600 }}>
                {mockup.activeCampaign}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {stats.map((row, idx) => (
              <div key={idx} className="ops-channel-row">
                <div>
                  <div className="ops-channel-name">{row.name}</div>
                  <div className="ops-channel-orders">
                    {row.spend} → {row.revenue}
                  </div>
                </div>
                <span className="ops-pill-orange">{row.roas}</span>
              </div>
            ))}
          </div>
        </>
      );
    }

    const badges = Array.isArray(mockup.badgesList) ? mockup.badgesList : [];
    const chat = mockup.sampleChat || {};
    return (
      <>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span className="ops-pill-blue">{mockup.responseTime}</span>
          <span className="ops-pill-orange">{mockup.satisfaction}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="ops-chat-bubble-user">{chat.user}</div>
          <div className="ops-chat-bubble-agent">{chat.agent}</div>
          <div
            style={{
              textAlign: "right",
              fontSize: 11.5,
              fontWeight: 700,
              color: PRIMARY,
            }}
          >
            {chat.status}
          </div>
        </div>

        <div className="ops-tag-row">
          {badges.map((b, idx) => (
            <span key={idx} className="ops-mini-tag">
              {b}
            </span>
          ))}
        </div>
      </>
    );
  };

  return (
    <div id="ops-service-root">
      {/* 1. Intro & Metrics */}
      <motion.div
        className="ops-intro-block"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="ops-eyebrow">
          <span className="ops-pulse-dot" />
          <span>{t("fulfillmentPage.omnichannelSection.eyebrow")}</span>
        </div>

        <h2 className="ops-headline">
          {t("fulfillmentPage.omnichannelSection.headline")}
        </h2>

        <p className="ops-subtitle">
          {t("fulfillmentPage.omnichannelSection.subtitle")}
        </p>

        <div className="ops-metrics-grid">
          {metrics.map((m, idx) => (
            <div key={idx} className="ops-metric-card">
              <div className="ops-metric-val">{m.val}</div>
              <div className="ops-metric-lbl">{m.lbl}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 2. Interactive 4-Pillar Operations Console */}
      <motion.div
        className="ops-console-box"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        <div className="ops-tabs-bar">
          {MODULE_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                className={`ops-tab-btn ${isActive ? "active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.icon}
                <span>
                  {t(`fulfillmentPage.omnichannelSection.tabs.${tab.key}`)}
                </span>
                {isActive && (
                  <motion.div
                    className="ops-tab-indicator"
                    layoutId="opsActiveTabIndicator"
                    transition={{ type: "spring", stiffness: 450, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="ops-console-body"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Left: Description & Highlights */}
            <div className="ops-module-info">
              <div>
                <div className="ops-module-badge">
                  <CheckCircleFilled />
                  <span>{activeModule?.badge}</span>
                </div>
                <h3 className="ops-module-title">{activeModule?.title}</h3>
                <p className="ops-module-desc">{activeModule?.desc}</p>
              </div>

              <div className="ops-highlights-list">
                {highlights.map((item, idx) => (
                  <div key={idx} className="ops-highlight-item">
                    <CheckCircleFilled className="ops-highlight-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Live SaaS Mockup */}
            <div className="ops-mockup-card">
              <div className="ops-mockup-topbar">
                <div className="ops-mockup-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="ops-mockup-header-title">
                  {activeModule?.mockup?.header}
                </div>
              </div>
              <div className="ops-mockup-content">{renderMockupContent()}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* 3. 4-Step Operations Workflow */}
      <motion.div
        className="ops-workflow-section"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
      >
        <div className="ops-workflow-header">
          <h3>{t("servicePage.operations.workflowTitle")}</h3>
          <p>{t("servicePage.operations.workflowSubtitle")}</p>
        </div>

        <div className="ops-workflow-grid">
          {Array.isArray(workflowSteps) &&
            workflowSteps.map((s, idx) => (
              <div key={idx} className="ops-workflow-step">
                <div className="ops-step-num">{s.step}</div>
                <div className="ops-step-title">{s.title}</div>
                <p className="ops-step-desc">{s.desc}</p>
              </div>
            ))}
        </div>
      </motion.div>

      {/* 4. Connected Fulfillment Bridge */}
      <motion.div
        className="ops-bridge-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
      >
        <div style={{ flex: "1 1 380px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 700,
              color: PRIMARY,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 6,
            }}
          >
            <GlobalOutlined />
            <span>{t("servicePage.operations.fulfillmentBridge.eyebrow")}</span>
          </div>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: 22,
              fontWeight: 800,
              color: NAVY,
              marginBottom: 6,
            }}
          >
            {t("servicePage.operations.fulfillmentBridge.title")}
          </div>
          <div style={{ fontSize: 14, color: "#475569", lineHeight: 1.6 }}>
            {t("servicePage.operations.fulfillmentBridge.desc")}
          </div>
          <div className="ops-bridge-pills">
            {Array.isArray(bridgePillars) &&
              bridgePillars.map((p, idx) => (
                <span key={idx} className="ops-bridge-pill">
                  {p}
                </span>
              ))}
          </div>
        </div>

        <Button
          size="large"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate(`/${lang}/fulfillment`)}
          style={{
            background: "#FFFFFF",
            borderColor: PRIMARY,
            color: PRIMARY,
            fontWeight: 700,
            height: 44,
            borderRadius: 8,
            padding: "0 20px",
          }}
        >
          {t("servicePage.operations.fulfillmentBridge.cta")}
        </Button>
      </motion.div>

      {/* 5. Navy-Ocean Blue CTA Box (Consistent with ServiceContent) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        style={{
          background: `linear-gradient(135deg, ${NAVY} 0%, #0F3A66 60%, ${PRIMARY} 100%)`,
          borderRadius: 16,
          padding: "32px 36px",
          color: "#FFFFFF",
          boxShadow: "0 12px 30px rgba(10, 37, 64, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div style={{ maxWidth: 520 }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              fontFamily: "'Barlow Condensed', sans-serif",
              letterSpacing: 0.8,
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            {t("fulfillmentPage.omnichannelSection.cta")}
          </div>
          <div style={{ fontSize: 14, color: "#93C5FD", lineHeight: 1.6 }}>
            {lang === "vi"
              ? "Chuyên gia vận hành & logistics của VietGlobal sẵn sàng tư vấn lộ trình tối ưu chi phí và tăng trưởng doanh số đa kênh cho bạn."
              : "VietGlobal operations & logistics specialists are ready to map out your omnichannel growth and fulfillment workflow."}
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRightOutlined />}
            onClick={() => navigate(`/${lang}/shipping-contact-us`)}
            style={{
              background: PRIMARY,
              borderColor: PRIMARY,
              fontWeight: 700,
              fontSize: 14,
              height: 46,
              padding: "0 24px",
              borderRadius: 8,
              boxShadow: "0 4px 14px rgba(20, 100, 196, 0.4)",
            }}
          >
            {t("fulfillmentPage.omnichannelSection.exploreBtn")}
          </Button>

          <Button
            size="large"
            icon={<PhoneOutlined />}
            href="tel:0346779622"
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              borderColor: "rgba(255, 255, 255, 0.25)",
              color: "#FFFFFF",
              fontWeight: 600,
              fontSize: 14,
              height: 46,
              padding: "0 20px",
              borderRadius: 8,
            }}
          >
            0346 779 622
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
