import React, { useEffect, useRef, useState } from 'react';
import { api } from '../api';
import { Network, Sparkles } from 'lucide-react';

const GROUP_COLORS = {
  Department: '#101C35',
  Document: '#27C6B5',
  Equipment: '#B7A5F5',
  Incident: '#F59E0B',
};

export default function KnowledgeGraphView({ onNavigate }) {
  const canvasRef = useRef(null);
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [loading, setLoading] = useState(true);
  const [selectedNode, setSelectedNode] = useState(null);

  const nodesRef = useRef([]);
  const linksRef = useRef([]);
  const animFrameRef = useRef(null);
  const dragRef = useRef({ isDragging: false, node: null });

  useEffect(() => {
    loadGraph();
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const loadGraph = async () => {
    try {
      setLoading(true);
      const data = await api.getKnowledgeGraph();
      setGraphData(data);
      initializeSimulation(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const initializeSimulation = (data) => {
    const width = 800;
    const height = 500;

    const nodes = data.nodes.map((n, idx) => {
      const angle = (idx / data.nodes.length) * 2 * Math.PI;
      const radius = n.group === 'Department' ? 70 : n.group === 'Equipment' ? 170 : 240;
      return {
        ...n,
        x: width / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * 30,
        y: height / 2 + Math.sin(angle) * radius + (Math.random() - 0.5) * 30,
        vx: 0,
        vy: 0,
        radius: n.group === 'Department' ? 24 : n.group === 'Equipment' ? 20 : 16,
      };
    });

    nodesRef.current = nodes;
    linksRef.current = data.links;

    const firstEq = nodes.find((n) => n.group === 'Equipment');
    if (firstEq) setSelectedNode(firstEq);

    startSimulation();
  };

  const startSimulation = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const tick = () => {
      const nodes = nodesRef.current;
      const links = linksRef.current;
      const width = canvas.width;
      const height = canvas.height;

      links.forEach((l) => {
        const source = nodes.find((n) => n.id === l.source);
        const target = nodes.find((n) => n.id === l.target);
        if (source && target) {
          const dx = target.x - source.x;
          const dy = target.y - source.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = (dist - 130) * 0.003;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;

          if (!dragRef.current.isDragging || dragRef.current.node !== source) {
            source.vx += fx;
            source.vy += fy;
          }
          if (!dragRef.current.isDragging || dragRef.current.node !== target) {
            target.vx -= fx;
            target.vy -= fy;
          }
        }
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < 200) {
            const force = (200 - dist) * 0.04;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            n1.vx -= fx;
            n1.vy -= fy;
            n2.vx += fx;
            n2.vy += fy;
          }
        }
      }

      nodes.forEach((n) => {
        if (!dragRef.current.isDragging || dragRef.current.node !== n) {
          n.vx += (width / 2 - n.x) * 0.0008;
          n.vy += (height / 2 - n.y) * 0.0008;
          n.vx *= 0.88;
          n.vy *= 0.88;
          n.x += n.vx;
          n.y += n.vy;

          n.x = Math.max(n.radius + 10, Math.min(width - n.radius - 10, n.x));
          n.y = Math.max(n.radius + 10, Math.min(height - n.radius - 10, n.y));
        }
      });

      ctx.clearRect(0, 0, width, height);

      links.forEach((l) => {
        const source = nodes.find((n) => n.id === l.source);
        const target = nodes.find((n) => n.id === l.target);
        if (source && target) {
          const isHighlighted =
            selectedNode &&
            (selectedNode.id === source.id || selectedNode.id === target.id);

          ctx.beginPath();
          ctx.moveTo(source.x, source.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = isHighlighted ? '#27C6B5' : '#CBD5E1';
          ctx.lineWidth = isHighlighted ? 2.2 : 1;
          ctx.stroke();
        }
      });

      nodes.forEach((n) => {
        const isSelected = selectedNode && selectedNode.id === n.id;
        const color = GROUP_COLORS[n.group] || '#101C35';

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, 2 * Math.PI);
        ctx.fillStyle = color;
        ctx.fill();

        ctx.lineWidth = isSelected ? 3 : 1.5;
        ctx.strokeStyle = isSelected ? '#27C6B5' : '#FFFFFF';
        ctx.stroke();

        ctx.fillStyle = '#101C35';
        ctx.font = isSelected ? 'bold 11px Plus Jakarta Sans' : '10px Plus Jakarta Sans';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y + n.radius + 12);
      });

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
  };

  const handleCanvasMouseDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = nodesRef.current.find((n) => {
      const dx = n.x - x;
      const dy = n.y - y;
      return Math.sqrt(dx * dx + dy * dy) <= n.radius + 6;
    });

    if (clicked) {
      dragRef.current = { isDragging: true, node: clicked };
      setSelectedNode(clicked);
    }
  };

  const handleCanvasMouseMove = (e) => {
    if (!dragRef.current.isDragging || !dragRef.current.node) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    dragRef.current.node.x = e.clientX - rect.left;
    dragRef.current.node.y = e.clientY - rect.top;
    dragRef.current.node.vx = 0;
    dragRef.current.node.vy = 0;
  };

  const handleCanvasMouseUp = () => {
    dragRef.current = { isDragging: false, node: null };
  };

  const connectedLinks = selectedNode
    ? linksRef.current.filter(
        (l) => l.source === selectedNode.id || l.target === selectedNode.id
      )
    : [];

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#101C35', margin: 0 }}>
          Knowledge Graph
        </h1>

        <div style={{ display: 'flex', gap: 10, background: '#FFFFFF', padding: '6px 12px', borderRadius: 8, border: '1px solid #E2E8F0' }}>
          {Object.entries(GROUP_COLORS).map(([group, col]) => (
            <div key={group} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', fontWeight: 600, color: '#334155' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: col }} />
              {group}
            </div>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid-2" style={{ gridTemplateColumns: '1.8fr 1fr' }}>
        <div className="metro-card" style={{ padding: 8 }}>
          <canvas
            ref={canvasRef}
            width={800}
            height={500}
            onMouseDown={handleCanvasMouseDown}
            onMouseMove={handleCanvasMouseMove}
            onMouseUp={handleCanvasMouseUp}
            style={{ width: '100%', height: '500px', background: '#F8FAFC', borderRadius: 10, cursor: 'grab' }}
          />
        </div>

        {/* Selected Entity */}
        <div className="metro-card" style={{ padding: 18 }}>
          {selectedNode ? (
            <div>
              <span
                className="badge"
                style={{
                  background: GROUP_COLORS[selectedNode.group],
                  color: '#FFFFFF',
                  fontSize: '0.68rem',
                  marginBottom: 8,
                }}
              >
                {selectedNode.group}
              </span>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#101C35', margin: '6px 0' }}>
                {selectedNode.label}
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#475569', marginBottom: 14 }}>
                {selectedNode.details}
              </p>

              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: 12, marginBottom: 14 }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 700, color: '#101C35', marginBottom: 8 }}>
                  Connections ({connectedLinks.length}):
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {connectedLinks.map((link, idx) => {
                    const otherNodeId = link.source === selectedNode.id ? link.target : link.source;
                    const otherNode = nodesRef.current.find((n) => n.id === otherNodeId);
                    return (
                      <div
                        key={idx}
                        onClick={() => otherNode && setSelectedNode(otherNode)}
                        style={{
                          background: '#F8FAFC',
                          padding: '6px 10px',
                          borderRadius: 6,
                          cursor: 'pointer',
                          fontSize: '0.76rem',
                          color: '#1E293B',
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        <span style={{ fontWeight: 600 }}>{otherNode?.label || otherNodeId}</span>
                        <span style={{ color: '#0F766E', fontSize: '0.68rem', fontWeight: 700 }}>{link.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => onNavigate('search', selectedNode.label)}
                className="btn btn-primary"
                style={{ width: '100%', fontSize: '0.78rem', padding: '8px' }}
              >
                <Sparkles size={13} /> Search Related Records
              </button>
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: '#64748B', fontSize: '0.85rem' }}>
              Click any node to inspect relationships.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
