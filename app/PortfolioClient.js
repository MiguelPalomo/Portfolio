"use client";

import { useState } from "react";
import Link from 'next/link';

export default function PortfolioClient({ projects }) {
    const [lightbox, setLightbox] = useState({ isOpen: false, projectId: null, imgIndex: 0 });
    const [activeTab, setActiveTab] = useState(projects[0]?.id || 0);

    const openLightbox = (projectId, index) => {
        setLightbox({ isOpen: true, projectId, imgIndex: index });
    };

    const closeLightbox = () => {
        setLightbox({ ...lightbox, isOpen: false });
    };

    const nextImage = (e) => {
        e.stopPropagation();
        const project = projects.find(p => p.id === lightbox.projectId);
        if (project) {
            const nextIndex = (lightbox.imgIndex + 1) % project.images.length;
            setLightbox({ ...lightbox, imgIndex: nextIndex });
        }
    };

    const prevImage = (e) => {
        e.stopPropagation();
        const project = projects.find(p => p.id === lightbox.projectId);
        if (project) {
            const prevIndex = (lightbox.imgIndex - 1 + project.images.length) % project.images.length;
            setLightbox({ ...lightbox, imgIndex: prevIndex });
        }
    };

    // Get current lightbox image details
    const currentProject = lightbox.projectId ? projects.find(p => p.id === lightbox.projectId) : null;
    const currentImageSrc = currentProject ? currentProject.images[lightbox.imgIndex] : "";

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

            {/* Lightbox Overlay */}
            {lightbox.isOpen && (
                <div
                    onClick={closeLightbox}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        background: 'rgba(0,0,0,0.9)',
                        zIndex: 1000,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(10px)'
                    }}
                >
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        style={{
                            position: 'absolute',
                            top: '20px',
                            right: '30px',
                            background: 'transparent',
                            border: 'none',
                            color: '#fff',
                            fontSize: '2rem',
                            cursor: 'pointer',
                            zIndex: 1001
                        }}
                    >
                        &times;
                    </button>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevImage}
                        style={{
                            position: 'absolute',
                            left: '20px',
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: '#fff',
                            fontSize: '2rem',
                            padding: '1rem',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            zIndex: 1001
                        }}
                    >
                        &#8249;
                    </button>

                    <button
                        onClick={nextImage}
                        style={{
                            position: 'absolute',
                            right: '20px',
                            background: 'rgba(255,255,255,0.1)',
                            border: 'none',
                            color: '#fff',
                            fontSize: '2rem',
                            padding: '1rem',
                            borderRadius: '50%',
                            cursor: 'pointer',
                            zIndex: 1001
                        }}
                    >
                        &#8250;
                    </button>

                    {/* Image */}
                    <div style={{ position: 'relative', maxWidth: '90%', maxHeight: '90%' }} onClick={e => e.stopPropagation()}>
                        <img
                            src={currentImageSrc}
                            alt="Project Screenshot"
                            style={{
                                maxWidth: '100%',
                                maxHeight: '85vh',
                                borderRadius: '8px',
                                boxShadow: '0 0 50px rgba(0,0,0,0.5)'
                            }}
                        />
                        <p style={{ textAlign: 'center', marginTop: '1rem', color: '#ccc' }}>
                            {lightbox.imgIndex + 1} / {currentProject.images.length}
                        </p>
                    </div>
                </div>
            )}

            {/* Hero Section */}
            <section style={{
                padding: '8rem 2rem',
                textAlign: 'center',
                background: 'radial-gradient(circle at center, #1a1a1a 0%, var(--background) 70%)'
            }}>
                <h1 style={{
                    fontSize: '4rem',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #fff, #a1a1aa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1.1
                }}>
                    Miguel's Portfolio
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-muted)',
                    maxWidth: '600px',
                    margin: '0 auto 2rem'
                }}>
                </p>
            </section>

            {/* Projects Section */}
            <section id="projects" style={{
                flex: 1,
                width: '100%',
                background: 'var(--background)'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem' }}>
                    <h2 style={{ fontSize: '3rem', marginBottom: '6rem', textAlign: 'center' }}>Selected Works</h2>


                    {/* Tabs Navigation */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '1rem',
                        marginBottom: '4rem',
                        flexWrap: 'wrap'
                    }}>
                        {projects.map((project) => (
                            <button
                                key={project.id}
                                onClick={() => setActiveTab(project.id)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '999px',
                                    border: activeTab === project.id ? '1px solid var(--primary)' : '1px solid var(--card-border)',
                                    background: activeTab === project.id ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                    color: activeTab === project.id ? '#fff' : 'var(--text-muted)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    fontSize: '1rem',
                                    fontWeight: activeTab === project.id ? 'bold' : 'normal',
                                    boxShadow: activeTab === project.id ? '0 0 15px rgba(59, 130, 246, 0.5)' : 'none'
                                }}
                            >
                                {project.name}
                            </button>
                        ))}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem' }}>
                        {projects.map((project, index) => {
                            if (project.id !== activeTab) return null;
                            const isEven = index % 2 === 0; // Keep original layout logic or force specific layout? Let's keep it simple and consistent.
                            // Since we are showing only one, we can force a consistent layout or keep the alternating one based on index for variety if they switch tabs.
                            // Let's force a consistent layout for the single view to avoid jumping, or maybe mapping index is fine. 
                            // Actually, if we only show one, 'isEven' based on the original index might be weird if we jump between them. 
                            // Let's just default to one layout for the active tab, or 'Left Image, Right Text' (row).
                            // But to keep the code minimal change, I will stick to mapping but filtering.
                            return (
                                <article key={project.id} style={{
                                    display: 'flex',
                                    flexDirection: 'row', // Force row for consistency in tab view? Or keep alternating?
                                    // If I use 'row' always, it might look better for a single item view.
                                    // Let's use 'row' (Image Left, Text Right) standard for the active tab view.
                                    alignItems: 'center',
                                    gap: '4rem',
                                    opacity: 0.9,
                                    animation: 'fadeIn 0.5s ease-in-out'
                                }}>

                                    {/* Visual / Gallery Side */}
                                    <div style={{
                                        flex: 1,
                                        height: '500px',
                                        background: 'var(--card-bg)',
                                        borderRadius: '24px',
                                        border: '1px solid var(--card-border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        position: 'relative',
                                        overflow: 'visible',
                                        boxShadow: '0 20px 40px rgba(0,0,0,0.2)'
                                    }}>
                                        {/* Decorative gradient blob */}
                                        <div style={{
                                            position: 'absolute',
                                            width: '100%',
                                            height: '100%',
                                            borderRadius: '24px',
                                            overflow: 'hidden',
                                            zIndex: 0
                                        }}>
                                            <div style={{
                                                position: 'absolute',
                                                width: '100%',
                                                height: '100%',
                                                background: `radial-gradient(circle at ${isEven ? '30% 30%' : '70% 70%'}, rgba(59, 130, 246, 0.15), transparent 60%)`
                                            }} />
                                        </div>

                                        {/* Gallery Layout */}
                                        <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            {project.images.map((img, idx) => {
                                                const offset = (idx - (project.images.length - 1) / 2) * 40;
                                                const rotate = (idx - (project.images.length - 1) / 2) * 5;
                                                const z = idx;

                                                return (
                                                    <img
                                                        key={idx}
                                                        src={img}
                                                        alt={`${project.name} screenshot ${idx + 1}`}
                                                        onClick={() => openLightbox(project.id, idx)}
                                                        style={{
                                                            position: 'absolute',
                                                            height: '300px',
                                                            width: 'auto',
                                                            maxHeight: '80%',
                                                            maxWidth: '80%',
                                                            objectFit: 'contain',
                                                            borderRadius: '12px',
                                                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                                                            transform: `translateX(${offset}px) rotate(${rotate}deg)`,
                                                            zIndex: z,
                                                            transition: 'all 0.3s ease',
                                                            border: '1px solid rgba(255,255,255,0.1)',
                                                            cursor: 'pointer'
                                                        }}
                                                        onMouseEnter={(e) => {
                                                            e.currentTarget.style.transform = `translateX(${offset}px) rotate(${rotate}deg) scale(1.05)`;
                                                            e.currentTarget.style.zIndex = 100; // Bring to front on hover
                                                        }}
                                                        onMouseLeave={(e) => {
                                                            e.currentTarget.style.transform = `translateX(${offset}px) rotate(${rotate}deg) scale(1)`;
                                                            e.currentTarget.style.zIndex = z;
                                                        }}
                                                    />
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Content Side */}
                                    <div style={{ flex: 1, textAlign: isEven ? 'left' : 'right' }}>
                                        <h3 style={{
                                            fontSize: '2.5rem',
                                            marginBottom: '1rem',
                                            background: 'linear-gradient(to right, #fff, #999)',
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            display: 'inline-block'
                                        }}>
                                            {project.name}
                                        </h3>

                                        <p style={{
                                            fontSize: '1.1rem',
                                            color: 'var(--text-muted)',
                                            marginBottom: '1.5rem',
                                            lineHeight: '1.7',
                                            marginLeft: isEven ? '0' : 'auto',
                                        }}>
                                            {project.description}
                                        </p>

                                        {/* Features List */}
                                        {project.features && (
                                            <ul style={{
                                                listStyle: 'none',
                                                marginBottom: '2rem',
                                                textAlign: isEven ? 'left' : 'right',
                                                color: 'var(--text-muted)',
                                                fontSize: '0.95rem'
                                            }}>
                                                {project.features.map((feature, i) => (
                                                    <li key={i} style={{ marginBottom: '0.5rem' }}>
                                                        <span style={{ color: 'var(--primary)', marginRight: '0.5rem' }}>•</span>
                                                        {feature}
                                                    </li>

                                                ))}
                                            </ul>
                                        )}

                                        <div style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            gap: '0.75rem',
                                            justifyContent: isEven ? 'flex-start' : 'flex-end'
                                        }}>
                                            {project.stack.map(tech => (
                                                <span key={tech} style={{
                                                    fontSize: '0.9rem',
                                                    border: '1px solid var(--card-border)',
                                                    padding: '0.4rem 1rem',
                                                    borderRadius: '999px',
                                                    color: '#fff',
                                                    background: 'rgba(255,255,255,0.03)'
                                                }}>
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>


                                        {/* Privacy Policy Link (Only for Pixel Heads) */}
                                        {project.id === 1 && (
                                            <div style={{ marginTop: '2rem' }}>
                                                <Link
                                                    href="/privacy-policy"
                                                    style={{
                                                        display: 'inline-block',
                                                        background: 'transparent',
                                                        border: '1px solid var(--text-muted)',
                                                        color: 'var(--text-muted)',
                                                        padding: '0.5rem 1rem',
                                                        borderRadius: '8px',
                                                        cursor: 'pointer',
                                                        fontSize: '0.9rem',
                                                        transition: 'all 0.2s',
                                                        textDecoration: 'none'
                                                    }}
                                                >
                                                    Privacy Policy
                                                </Link>
                                            </div>
                                        )}
                                    </div>

                                </article>
                            );
                        })}
                    </div>
                </div>
            </section >


            <footer style={{
                padding: '2rem',
                textAlign: 'center',
                borderTop: '1px solid var(--card-border)',
                color: 'var(--text-muted)',
                fontSize: '0.9rem',
                background: 'var(--background)'
            }
            }>
                <p>&copy; {new Date().getFullYear()} Miguel. Built with Next.js.</p>

                <a href="/privacy-policy" style={{ opacity: 0, pointerEvents: 'none', height: 0, width: 0, overflow: 'hidden', display: 'block' }}>
                    Privacy Policy
                </a>
            </footer>
        </div>
    );
}
