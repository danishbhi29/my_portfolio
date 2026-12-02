import React, { useState, useMemo, useEffect } from 'react';
import {
  Terminal,
  BrainCircuit,
  Sparkles,
  Bot,
  Layers3,
  Database,
  Server,
  Wrench,
  Search,
  CheckCircle2,
  SlidersHorizontal,
  X,
  Cpu,
} from 'lucide-react';
import { technicalSkills } from '../data/skillsData';

const iconMap = {
  Terminal,
  BrainCircuit,
  Sparkles,
  Bot,
  Layers3,
  Database,
  Server,
  Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Make sure cards are visible on filter or search updates
  useEffect(() => {
    const els = document.querySelectorAll('.skills-section .reveal');
    els.forEach((el) => el.classList.add('is-visible'));
  }, [selectedCategory, searchQuery]);

  // Filter skills based on category tab & search query
  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return technicalSkills
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => {
        if (!q) return { ...cat, matchingSkills: cat.skills, matchCount: cat.skills.length };
        const matching = cat.skills.filter(
          (s) => s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q)
        );
        return {
          ...cat,
          matchingSkills: matching,
          matchCount: matching.length,
          matchesCategory: cat.category.toLowerCase().includes(q) || cat.badge.toLowerCase().includes(q),
        };
      })
      .filter((cat) => !q || cat.matchCount > 0 || cat.matchesCategory);
  }, [selectedCategory, searchQuery]);

  const totalSkillsCount = useMemo(() => {
    return technicalSkills.reduce((acc, cat) => acc + cat.skills.length, 0);
  }, []);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section className="skills-section" id="skills">
      <div className="section-shell">
        {/* Section Heading */}
        <div className="section-heading reveal">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" /> TECHNICAL ARSENAL
            </div>
            <h2>
              Engineered for<br />
              <span>intelligence.</span>
            </h2>
          </div>
          <p className="section-lede">
            Comprehensive technical competencies extracted directly from production builds, multimodal research, and autonomous agent systems.
          </p>
        </div>

        {/* Highlight Metrics Strip */}
        <div className="skills-metrics-strip reveal" style={{ '--reveal-delay': '80ms' }}>
          <div className="metric-box">
            <span className="metric-num">08</span>
            <div className="metric-label">
              <strong>Core Domains</strong>
              <span>Architected &amp; tested</span>
            </div>
          </div>
          <div className="metric-divider" />
          <div className="metric-box">
            <span className="metric-num">{totalSkillsCount}+</span>
            <div className="metric-label">
              <strong>Verified Skills</strong>
              <span>Resume &amp; Project verified</span>
            </div>
          </div>
          <div className="metric-divider" />
          <div className="metric-box">
            <span className="metric-num">100%</span>
            <div className="metric-label">
              <strong>Grounded Experience</strong>
              <span>Real codebases &amp; repos</span>
            </div>
          </div>
          <div className="metric-divider" />
          <div className="metric-box">
            <span className="metric-highlight">RAG &amp; Agents</span>
            <div className="metric-label">
              <strong>Specialization</strong>
              <span>LangGraph · MCP · ChromaDB</span>
            </div>
          </div>
        </div>

        {/* Interactive Controls: Category Tabs & Search Bar */}
        <div className="skills-controls-bar reveal" style={{ '--reveal-delay': '140ms' }}>
          {/* Category Tabs */}
          <div className="category-tabs-scroll">
            <button
              type="button"
              className={`cat-tab-btn ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              <span>All Categories</span>
              <span className="cat-count">08</span>
            </button>
            {technicalSkills.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`cat-tab-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.category}</span>
                <span className="cat-count">{String(cat.skills.length).padStart(2, '0')}</span>
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="skills-search-wrapper">
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search skills (e.g. LangChain, PyTorch, RLS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="skills-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-cards-grid">
          {filteredCategories.length === 0 ? (
            <div className="skills-empty-state">
              <SlidersHorizontal size={24} />
              <p>No skills matching &ldquo;{searchQuery}&rdquo;</p>
              <button type="button" onClick={() => setSearchQuery('')} className="reset-filter-btn">
                Clear filter
              </button>
            </div>
          ) : (
            filteredCategories.map((cat, index) => {
              const IconComponent = iconMap[cat.icon] || Cpu;
              const displaySkills = searchQuery ? cat.matchingSkills : cat.skills;

              return (
                <article
                  key={cat.id}
                  className="skill-card reveal"
                  onMouseMove={handleMouseMove}
                  style={{
                    '--card-accent': cat.accent,
                    '--reveal-delay': `${(index % 4) * 80}ms`,
                  }}
                >
                  {/* Subtle mouse spotlight glow layer */}
                  <div className="card-spotlight" />

                  {/* Top Bar with Number & Category Badge */}
                  <div className="skill-card-topbar">
                    <div className="card-num-badge">
                      <span className="card-num">{cat.number}</span>
                      <span className="card-pulse-dot" />
                      <span className="card-sub-badge">{cat.badge}</span>
                    </div>
                    <div className="card-icon-box" style={{ color: cat.accent }}>
                      <IconComponent size={18} />
                    </div>
                  </div>

                  {/* Card Title & Description */}
                  <div className="skill-card-body">
                    <h3 className="card-title">{cat.category}</h3>
                    <p className="card-desc">{cat.description}</p>
                  </div>

                  {/* Skill Badges List */}
                  <div className="skill-badges-container">
                    {displaySkills.map((skill) => {
                      const isHighlighted = skill.highlight;
                      const matchesSearch =
                        searchQuery &&
                        (skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.role.toLowerCase().includes(searchQuery.toLowerCase()));

                      return (
                        <div
                          key={skill.name}
                          className={`skill-pill ${isHighlighted ? 'is-featured' : ''} ${
                            matchesSearch ? 'is-search-match' : ''
                          }`}
                        >
                          <div className="skill-pill-content">
                            {isHighlighted && <span className="pill-star-indicator">✦</span>}
                            <span className="skill-name">{skill.name}</span>
                          </div>
                          <span className="skill-role-tag">{skill.role}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Card Footer Line */}
                  <div className="skill-card-footer">
                    <span className="skills-counter-text">
                      {displaySkills.length} {displaySkills.length === 1 ? 'skill' : 'technologies'}
                    </span>
                    <span className="verified-status">
                      <CheckCircle2 size={11} /> VERIFIED
                    </span>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
