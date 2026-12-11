import { useCallback, useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  ArrowUpRight, Check, Code2, ExternalLink, Eye, EyeOff, FolderKanban,
  Globe, ImagePlus, LayoutDashboard, LogOut, Pencil, Plus, RefreshCw,
  Save, Trash2, X
} from "lucide-react";
import {
  adminRequest, clearAdminSession, getAdminToken, splitTechnologies
} from "./adminApi";
import "./admin.css";

const emptyForm = {
  title: "", client: "", description: "", technologies: "",
  category: "Web Development", liveUrl: "", githubUrl: "",
  isPublished: false, featured: false,
};

function StatCard({ label, value, icon: Icon, detail }) {
  return (
    <article className="admin-stat-card">
      <div className="admin-stat-icon"><Icon size={19} /></div>
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{detail}</span>
    </article>
  );
}

function ProjectEditor({ project, onClose, onSaved }) {
  const [form, setForm] = useState(project ? {
    title: project.title || "",
    client: project.client || "",
    description: project.description || "",
    technologies: Array.isArray(project.technologies) ? project.technologies.join(", ") : "",
    category: project.category || "Web Development",
    liveUrl: project.liveUrl || "",
    githubUrl: project.githubUrl || "",
    isPublished: Boolean(project.isPublished),
    featured: Boolean(project.featured),
  } : emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(project?.image || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!imageFile) return undefined;
    const objectUrl = URL.createObjectURL(imageFile);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const body = new FormData();
      body.append("title", form.title.trim());
      body.append("client", form.client.trim());
      body.append("description", form.description.trim());
      body.append("category", form.category);
      body.append("liveUrl", form.liveUrl.trim());
      body.append("githubUrl", form.githubUrl.trim());
      body.append("isPublished", String(form.isPublished));
      body.append("featured", String(form.featured));
      splitTechnologies(form.technologies).forEach((technology) => {
        body.append("technologies", technology);
      });
      if (imageFile) body.append("image", imageFile);

      if (!project && !imageFile) {
        throw new Error("Please choose a project screenshot.");
      }

      const result = await adminRequest(
        project ? `/api/projects/${project._id}` : "/api/projects",
        { method: project ? "PUT" : "POST", body }
      );
      onSaved(result.project);
    } catch (err) {
      setError(err.message || "Unable to save this project.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="admin-modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="admin-editor-modal" role="dialog" aria-modal="true" aria-labelledby="editor-title">
        <header className="admin-modal-header">
          <div>
            <p className="admin-eyebrow">{project ? "UPDATE PORTFOLIO" : "ADD TO PORTFOLIO"}</p>
            <h2 id="editor-title">{project ? "Edit project" : "New project"}</h2>
          </div>
          <button className="admin-icon-btn" onClick={onClose} type="button" aria-label="Close"><X size={20} /></button>
        </header>

        <form className="admin-form admin-project-form" onSubmit={handleSubmit}>
          <div className="admin-form-grid">
            <label>
              Project title *
              <input name="title" value={form.title} onChange={updateField} required placeholder="e.g. Takeout Store" />
            </label>
            <label>
              Client / website for
              <input name="client" value={form.client} onChange={updateField} placeholder="e.g. Personal project or client name" />
            </label>
            <label>
              Category
              <select name="category" value={form.category} onChange={updateField}>
                <option>Web Development</option>
                <option>Web Application</option>
                <option>E-commerce</option>
                <option>UI/UX Design</option>
                <option>Mobile Application</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              Technologies
              <input name="technologies" value={form.technologies} onChange={updateField} placeholder="React, Node.js, MongoDB" />
              <small>Separate technologies with commas.</small>
            </label>
          </div>

          <label>
            Project description *
            <textarea name="description" rows="4" value={form.description} onChange={updateField} required placeholder="Describe what you built and the problem it solves." />
          </label>

          <div className="admin-form-grid">
            <label>
              Live website URL
              <input type="url" name="liveUrl" value={form.liveUrl} onChange={updateField} placeholder="https://example.com" />
            </label>
            <label>
              GitHub repository URL
              <input type="url" name="githubUrl" value={form.githubUrl} onChange={updateField} placeholder="https://github.com/..." />
            </label>
          </div>

          <label className="admin-upload-label">
            Project screenshot {project ? "(optional — choose to replace)" : "*"}
            <span className="admin-upload-box">
              {preview ? (
                <img src={preview} alt="Project preview" className="admin-upload-preview" />
              ) : (
                <span className="admin-upload-placeholder"><ImagePlus size={26} /><b>Choose screenshot</b><small>JPG, PNG or WebP · Max 5 MB</small></span>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setImageFile(event.target.files?.[0] || null)}
              />
            </span>
          </label>

          <div className="admin-check-row">
            <label className="admin-checkbox"><input type="checkbox" name="isPublished" checked={form.isPublished} onChange={updateField} /> Publish on website</label>
            <label className="admin-checkbox"><input type="checkbox" name="featured" checked={form.featured} onChange={updateField} /> Mark as featured</label>
          </div>

          {error && <div className="admin-alert admin-alert-error">{error}</div>}
          <footer className="admin-editor-actions">
            <button type="button" className="admin-secondary-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="admin-primary-btn" disabled={saving}>
              <Save size={16} /> {saving ? "Saving..." : project ? "Save changes" : "Create project"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const token = getAdminToken();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [busyId, setBusyId] = useState("");
  const [filter, setFilter] = useState("all");

  const email = sessionStorage.getItem("alexonetech_admin_email") || "Administrator";

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setPageError("");
    try {
      const data = await adminRequest("/api/projects/admin");
      setProjects(data.projects || []);
    } catch (err) {
      setPageError(err.message || "Could not load projects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (token) loadProjects();
  }, [token, loadProjects]);

  const stats = useMemo(() => ({
    total: projects.length,
    published: projects.filter((project) => project.isPublished).length,
    drafts: projects.filter((project) => !project.isPublished).length,
  }), [projects]);

  const visibleProjects = projects.filter((project) => {
    if (filter === "published") return project.isPublished;
    if (filter === "drafts") return !project.isPublished;
    return true;
  });

  if (!token) return <Navigate to="/admin/login" replace />;

  function logout() {
    clearAdminSession();
    navigate("/admin/login", { replace: true });
  }

  function openNewProject() {
    setEditingProject(null);
    setEditorOpen(true);
  }

  function openEditProject(project) {
    setEditingProject(project);
    setEditorOpen(true);
  }

  function handleSaved(savedProject) {
    setProjects((current) => {
      const exists = current.some((project) => project._id === savedProject._id);
      return exists
        ? current.map((project) => project._id === savedProject._id ? savedProject : project)
        : [savedProject, ...current];
    });
    setEditorOpen(false);
    setEditingProject(null);
  }

  async function togglePublished(project) {
    setBusyId(project._id);
    setPageError("");
    try {
      const result = await adminRequest(`/api/projects/${project._id}`, {
        method: "PUT",
        body: JSON.stringify({ isPublished: !project.isPublished }),
      });
      setProjects((current) => current.map((item) => item._id === project._id ? result.project : item));
    } catch (err) {
      setPageError(err.message || "Could not update publishing status.");
    } finally {
      setBusyId("");
    }
  }

  async function deleteProject(project) {
    const confirmed = window.confirm(`Delete "${project.title}"? This cannot be undone.`);
    if (!confirmed) return;

    setBusyId(project._id);
    setPageError("");
    try {
      await adminRequest(`/api/projects/${project._id}`, { method: "DELETE" });
      setProjects((current) => current.filter((item) => item._id !== project._id));
    } catch (err) {
      setPageError(err.message || "Could not delete project.");
    } finally {
      setBusyId("");
    }
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-sidebar-brand" href="/admin">ALEXONE<span>TECH</span></a>
        <p className="admin-sidebar-caption">WORKSPACE</p>
        <div className="admin-sidebar-link admin-sidebar-link-active"><LayoutDashboard size={18} /> Overview</div>
        <div className="admin-sidebar-link"><FolderKanban size={18} /> Projects</div>
        <div className="admin-sidebar-bottom">
          <div className="admin-user-avatar">A</div>
          <div className="admin-user-info"><b>Administrator</b><small>{email}</small></div>
          <button className="admin-icon-btn admin-logout-icon" onClick={logout} title="Sign out"><LogOut size={18} /></button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-eyebrow">ALEXONE PORTFOLIO</p>
            <h1>Dashboard</h1>
          </div>
          <div className="admin-topbar-actions">
            <a href="/" target="_blank" rel="noreferrer" className="admin-view-site"><ExternalLink size={16} /> View website</a>
            <button className="admin-secondary-btn admin-logout-btn" onClick={logout}><LogOut size={16} /> Sign out</button>
          </div>
        </header>

        <section className="admin-content">
          <div className="admin-welcome-row">
            <div><h2>Portfolio overview</h2><p>Manage the projects displayed on your public website.</p></div>
            <button className="admin-primary-btn" onClick={openNewProject}><Plus size={17} /> Add project</button>
          </div>

          <div className="admin-stats-grid">
            <StatCard label="Total projects" value={stats.total} icon={FolderKanban} detail="All projects in your database" />
            <StatCard label="Published" value={stats.published} icon={Globe} detail="Visible on your portfolio" />
            <StatCard label="Drafts" value={stats.drafts} icon={EyeOff} detail="Not visible to visitors" />
          </div>

          <section className="admin-project-panel">
            <div className="admin-panel-heading">
              <div><h2>Your projects</h2><p>Update, publish or remove your work.</p></div>
              <button className="admin-icon-text-btn" onClick={loadProjects} disabled={loading}><RefreshCw size={16} /> Refresh</button>
            </div>

            <div className="admin-filter-row">
              {[
                ["all", `All (${stats.total})`],
                ["published", `Published (${stats.published})`],
                ["drafts", `Drafts (${stats.drafts})`],
              ].map(([value, label]) => (
                <button key={value} className={`admin-filter-btn ${filter === value ? "active" : ""}`} onClick={() => setFilter(value)}>{label}</button>
              ))}
            </div>

            {pageError && <div className="admin-alert admin-alert-error">{pageError}</div>}
            {loading ? (
              <div className="admin-empty-state"><RefreshCw className="admin-spin" size={22} /><p>Loading your projects...</p></div>
            ) : visibleProjects.length === 0 ? (
              <div className="admin-empty-state"><Code2 size={28} /><h3>No projects here yet</h3><p>Add a project to start building your portfolio.</p><button className="admin-primary-btn" onClick={openNewProject}><Plus size={16} /> Add your first project</button></div>
            ) : (
              <div className="admin-project-list">
                {visibleProjects.map((project) => (
                  <article className="admin-project-row" key={project._id}>
                    <img className="admin-project-thumb" src={project.image} alt={project.title} />
                    <div className="admin-project-details">
                      <div className="admin-project-title-line">
                        <h3>{project.title}</h3>
                        <span className={`admin-status ${project.isPublished ? "published" : "draft"}`}>{project.isPublished ? "Published" : "Draft"}</span>
                        {project.featured && <span className="admin-featured-tag">Featured</span>}
                      </div>
                      <p>{project.client || project.category || "Portfolio project"}</p>
                      <div className="admin-tech-list">
                        {(project.technologies || []).slice(0, 4).map((tech, index) => <span key={`${tech}-${index}`}>{tech}</span>)}
                      </div>
                    </div>
                    <div className="admin-project-actions">
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="admin-row-icon" title="Open live website"><ArrowUpRight size={17} /></a>}
                      <button className="admin-row-icon" onClick={() => openEditProject(project)} title="Edit project"><Pencil size={17} /></button>
                      <button className="admin-row-icon" onClick={() => togglePublished(project)} disabled={busyId === project._id} title={project.isPublished ? "Unpublish" : "Publish"}>
                        {project.isPublished ? <EyeOff size={17} /> : <Eye size={17} />}
                      </button>
                      <button className="admin-row-icon danger" onClick={() => deleteProject(project)} disabled={busyId === project._id} title="Delete project"><Trash2 size={17} /></button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
          <p className="admin-footer-note">Changes to published projects appear on your public portfolio.</p>
        </section>
      </main>

      {editorOpen && (
        <ProjectEditor
          project={editingProject}
          onClose={() => { setEditorOpen(false); setEditingProject(null); }}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
}
