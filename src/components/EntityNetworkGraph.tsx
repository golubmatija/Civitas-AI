import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  name: string;
  type: 'entity' | 'owner' | 'source';
  score?: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
  value: number;
}

const EntityNetworkGraph = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = React.useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(entries => {
      if (entries[0]) {
        setDimensions({
          width: entries[0].contentRect.width,
          height: entries[0].contentRect.height
        });
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const { width, height } = dimensions;

    // Clear previous SVG
    d3.select(svgRef.current).selectAll("*").remove();

    const nodes: Node[] = [
      // Owners
      { id: 'O1', name: 'John "Shell" Doe', type: 'owner', score: 9.8 },
      { id: 'O2', name: 'Mark P.', type: 'owner', score: 7.5 },
      { id: 'O3', name: 'Cartel Group Z', type: 'owner', score: 10.0 },
      // Entities
      { id: 'E1', name: 'Phantom Paradise Ltd', type: 'entity' },
      { id: 'E2', name: 'City Dev Fund', type: 'entity' },
      { id: 'E3', name: 'Concrete Supply Co', type: 'entity' },
      { id: 'E4', name: 'Shell Corp Alpha', type: 'entity' },
      { id: 'E5', name: 'Offshore Holding B', type: 'entity' },
      // Sources
      { id: 'S1', name: 'Public Budget', type: 'source' },
      { id: 'S2', name: 'Unknown Investment', type: 'source' },
    ];

    const links: Link[] = [
      { source: 'O1', target: 'E1', value: 2 },
      { source: 'O1', target: 'E4', value: 1 },
      { source: 'O2', target: 'E5', value: 2 },
      { source: 'O3', target: 'E3', value: 3 },
      { source: 'S1', target: 'E2', value: 5 },
      { source: 'E2', target: 'E1', value: 3 },
      { source: 'E1', target: 'E5', value: 1 },
      { source: 'S2', target: 'E3', value: 4 },
      { source: 'O3', target: 'E5', value: 2 },
    ];

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height])
      .attr("width", width)
      .attr("height", height);

    const g = svg.append("g");

    // Add zoom
    svg.call(d3.zoom<SVGSVGElement, unknown>()
      .extent([[0, 0], [width, height]])
      .scaleExtent([0.1, 4])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
      }));

    const simulation = d3.forceSimulation<Node>(nodes)
      .force("link", d3.forceLink<Node, Link>(links).id(d => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(50));

    const link = g.append("g")
      .attr("stroke", "#ffffff10")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", d => Math.sqrt(d.value) * 2);

    const node = g.append("g")
      .attr("stroke", "#fff")
      .attr("stroke-width", 1)
      .selectAll<SVGGElement, Node>("g")
      .data(nodes)
      .join("g")
      .call(d3.drag<SVGGElement, Node>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended) as any);

    node.append("circle")
      .attr("r", d => d.type === 'owner' ? 8 : 6)
      .attr("fill", d => {
        if (d.type === 'owner') return d.score && d.score > 8 ? '#ef4444' : '#3b82f6';
        if (d.type === 'source') return '#10b981';
        return '#94a3b8';
      })
      .attr("stroke", d => (d.score && d.score > 8) ? '#ff0000' : 'none')
      .attr("stroke-width", 2);

    node.append("text")
      .attr("x", 12)
      .attr("y", 4)
      .text(d => d.name)
      .attr("fill", "#94a3b8")
      .attr("font-size", "10px")
      .attr("font-family", "JetBrains Mono, monospace")
      .style("pointer-events", "none");

    simulation.on("tick", () => {
      link
        .attr("x1", d => (d.source as Node).x!)
        .attr("y1", d => (d.source as Node).y!)
        .attr("x2", d => (d.target as Node).x!)
        .attr("y2", d => (d.target as Node).y!);

      node
        .attr("transform", d => `translate(${d.x},${d.y})`);
    });

    function dragstarted(event: d3.D3DragEvent<SVGGElement, Node, any>, d: Node) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
    }

    function dragged(event: d3.D3DragEvent<SVGGElement, Node, any>, d: Node) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: d3.D3DragEvent<SVGGElement, Node, any>, d: Node) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
    }

    return () => { simulation.stop(); };
  }, [dimensions]);

  return (
    <div ref={containerRef} className="w-full h-[600px] bg-[#050505] border border-white/10 rounded-lg relative overflow-hidden group">
      <div className="absolute top-4 left-4 z-10 space-y-2 pointer-events-none">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest italic bg-black/40 px-2 py-1 rounded border border-white/5 backdrop-blur-sm shadow-xl">
          Entity Relationship Diagram // Live Sync
        </div>
        <div className="flex gap-4 text-[8px] font-mono text-slate-500 uppercase bg-black/40 px-2 py-1 rounded border border-white/5 backdrop-blur-sm">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Owner</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500"></div> Bandit</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-slate-400"></div> Entity</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Source</div>
        </div>
      </div>
      <svg ref={svgRef} className="w-full h-full cursor-move" />
      <div className="absolute bottom-4 right-4 text-[8px] font-mono text-slate-600 uppercase">
        Use Scroll to Zoom // Drag to Explore Nodes
      </div>
    </div>
  );
};

export default EntityNetworkGraph;
