import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { sankey, sankeyLinkHorizontal, sankeyCenter } from 'd3-sankey';

interface Node {
  name: string;
  category: string;
}

interface Link {
  source: number | string;
  target: number | string;
  value: number;
}

interface SankeyData {
  nodes: Node[];
  links: Link[];
}

const CapitalFlowVisualizer: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  const data: SankeyData = {
    nodes: [
      { name: 'Public Budget', category: 'source' },
      { name: 'Foundation X', category: 'intermediary' },
      { name: 'Infrastructure Co.', category: 'intermediary' },
      { name: 'Media Corp A', category: 'intermediary' },
      { name: 'Offshore Entity 1', category: 'sink' },
      { name: 'Offshore Entity 2', category: 'sink' },
      { name: 'John "Shell" Doe', category: 'sink' },
      { name: 'Cartel Group Z', category: 'sink' },
    ],
    links: [
      { source: 0, target: 1, value: 500000 },
      { source: 0, target: 2, value: 1200000 },
      { source: 0, target: 3, value: 300000 },
      { source: 1, target: 4, value: 250000 },
      { source: 1, target: 6, value: 250000 },
      { source: 2, target: 4, value: 400000 },
      { source: 2, target: 5, value: 600000 },
      { source: 2, target: 7, value: 200000 },
      { source: 3, target: 5, value: 100000 },
      { source: 3, target: 7, value: 200000 },
    ],
  };

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;
    const padding = 20;

    const svg = d3.select(svgRef.current)
      .attr('viewBox', `0 0 ${width} ${height}`)
      .attr('width', '100%')
      .attr('height', '100%');

    svg.selectAll('*').remove();

    const sankeyGenerator = sankey<Node, Link>()
      .nodeWidth(15)
      .nodePadding(10)
      .extent([[padding, padding], [width - padding, height - padding]])
      .nodeAlign(sankeyCenter);

    const { nodes, links } = sankeyGenerator({
      nodes: data.nodes.map(d => Object.assign({}, d)),
      links: data.links.map(d => Object.assign({}, d))
    });

    // Links
    svg.append('g')
      .attr('fill', 'none')
      .attr('stroke-opacity', 0.2)
      .selectAll('path')
      .data(links)
      .join('path')
      .attr('d', sankeyLinkHorizontal())
      .attr('stroke', (d: any) => d.target.category === 'sink' ? '#ef4444' : '#3b82f6')
      .attr('stroke-width', (d: any) => Math.max(1, d.width))
      .on('mouseover', function() { d3.select(this).attr('stroke-opacity', 0.5); })
      .on('mouseout', function() { d3.select(this).attr('stroke-opacity', 0.2); })
      .append('title')
      .text((d: any) => `${d.source.name} → ${d.target.name}\n${d.value.toLocaleString()} €`);

    // Nodes
    const node = svg.append('g')
      .selectAll('g')
      .data(nodes)
      .join('g');

    node.append('rect')
      .attr('x', (d: any) => d.x0)
      .attr('y', (d: any) => d.y0)
      .attr('height', (d: any) => d.y1 - d.y0)
      .attr('width', (d: any) => d.x1 - d.x0)
      .attr('fill', (d: any) => {
        if (d.category === 'source') return '#10b981';
        if (d.category === 'sink') return '#ef4444';
        return '#3b82f6';
      })
      .attr('rx', 2);

    node.append('text')
      .attr('x', (d: any) => d.x0 < width / 2 ? d.x1 + 6 : d.x0 - 6)
      .attr('y', (d: any) => (d.y1 + d.y0) / 2)
      .attr('dy', '0.35em')
      .attr('text-anchor', (d: any) => d.x0 < width / 2 ? 'start' : 'end')
      .attr('fill', '#94a3b8')
      .attr('font-size', '10px')
      .attr('font-family', 'monospace')
      .attr('font-weight', 'bold')
      .text((d: any) => d.name.toUpperCase());

  }, []);

  return (
    <div className="w-full h-full bg-[#0a0a0a] border border-white/10 rounded-lg p-4 overflow-hidden">
      <div className="text-[10px] text-slate-500 uppercase font-bold mb-4 tracking-widest italic border-b border-white/5 pb-2">
        Capital Flow Dynamics // Sankey Projection
      </div>
      <svg ref={svgRef} className="w-full h-[400px]" />
    </div>
  );
};

export default CapitalFlowVisualizer;
