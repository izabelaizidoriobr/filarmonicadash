/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, Edit2, Trash2, ArrowUp, ArrowDown, Copy, Calendar, Eye, Image, 
  HelpCircle, AlignLeft, BarChart3, Star, Sparkles, Check, CheckSquare, Globe
} from 'lucide-react';
import { Banner, SiteStatistics, ValueItem, TimelineEvent, AuditLog } from '../types';
import { ImageUploader } from './MiniWidgets';

interface SiteCMSProps {
  banners: Banner[];
  setBanners: React.Dispatch<React.SetStateAction<Banner[]>>;
  statistics: SiteStatistics;
  setStatistics: React.Dispatch<React.SetStateAction<SiteStatistics>>;
  values: ValueItem[];
  setValues: React.Dispatch<React.SetStateAction<ValueItem[]>>;
  timeline: TimelineEvent[];
  setTimeline: React.Dispatch<React.SetStateAction<TimelineEvent[]>>;
  addAuditLog: (action: string, module: string, details: string) => void;
  selectedEntityForEdit: any;
  setSelectedEntityForEdit: (entity: any) => void;
}

export default function SiteCMS({
  banners,
  setBanners,
  statistics,
  setStatistics,
  values,
  setValues,
  timeline,
  setTimeline,
  addAuditLog,
  selectedEntityForEdit,
  setSelectedEntityForEdit
}: SiteCMSProps) {
  const [subTab, setSubTab] = useState<'banners' | 'stats' | 'sobre' | 'timeline'>('banners');

  // Modal triggers
  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [activeBanner, setActiveBanner] = useState<Partial<Banner> | null>(null);

  const [valueModalOpen, setValueModalOpen] = useState(false);
  const [activeValue, setActiveValue] = useState<Partial<ValueItem> | null>(null);

  const [timelineModalOpen, setTimelineModalOpen] = useState(false);
  const [activeTimeline, setActiveTimeline] = useState<Partial<TimelineEvent> | null>(null);

  // About Us top elements (Primary title and Description)
  const [sobreTitulo, setSobreTitulo] = useState('Nossa Sonoridade Inspira o Amanhã');
  const [sobreSub, setSobreSub] = useState('Como ensinamos música clássica de bocal');
  const [sobreDesc, setSobreDesc] = useState('Há mais de uma década, assumimos a missão de democratizar o acesso sônico ao trompete, trombone de vara, trompa e demais metais pesados. Oferecendo suporte, mentoria instrucional gratuita e alimentação aos alunos, forjamos cidadãos dedicados e refinados.');
  const [missao, setMissao] = useState('Despertar talentos musicais por meio da excelência social.');
  const [visao, setVisao] = useState('Ser referência latino-americana em orquestras de metais.');

  const [ctaTitle, setCtaTitle] = useState('Pronto para Deixar sua Marca Sônica?');
  const [ctaText, setCtaText] = useState('Inscreva-se ou agende uma visita guiada para conhecer nossas instalações acústicas.');
  const [ctaBtn, setCtaBtn] = useState('Seja um Aluno');

  // ==========================================
  // BANNERS HANDLERS
  // ==========================================
  const handleOpenBannerModal = (banner: Partial<Banner> | null) => {
    setActiveBanner(banner || {
      id: '',
      title: '',
      subtitle: '',
      text: '',
      imageDesktop: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
      imageMobile: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
      primaryBtnText: 'Inscreva-se',
      primaryBtnLink: '#inscricao',
      secondaryBtnText: 'Saiba Mais',
      secondaryBtnLink: '#valores',
      order: BannersSorted().length + 1,
      status: 'active'
    });
    setBannerModalOpen(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBanner) return;

    if (activeBanner.id) {
      // Edit
      setBanners(prev => prev.map(b => b.id === activeBanner.id ? (activeBanner as Banner) : b));
      addAuditLog('Editou Banner', 'Site Banners', `Alterou banner: ${activeBanner.title}`);
    } else {
      // Add
      const newBanner = {
        ...activeBanner,
        id: `banner-${Date.now()}`
      } as Banner;
      setBanners(prev => [...prev, newBanner]);
      addAuditLog('Criou Banner', 'Site Banners', `Inseriu banner: ${newBanner.title}`);
    }
    setBannerModalOpen(false);
    setActiveBanner(null);
  };

  const handleDeleteBanner = (id: string, name: string) => {
    setBanners(prev => prev.filter(b => b.id !== id));
    addAuditLog('Deletou Banner', 'Site Banners', `Removeu banner de ID: ${id} (${name})`);
  };

  const handleDuplicateBanner = (b: Banner) => {
    const dup = {
      ...b,
      id: `banner-dup-${Date.now()}`,
      title: `${b.title} (Cópia)`,
      order: BannersSorted().length + 1
    };
    setBanners(prev => [...prev, dup]);
    addAuditLog('Duplicou Banner', 'Site Banners', `Duplicou banner: ${b.title}`);
  };

  const handleMoveBanner = (index: number, direction: 'up' | 'down') => {
    const sorted = BannersSorted();
    const newIdx = direction === 'up' ? index - 1 : index + 1;
    if (newIdx < 0 || newIdx >= sorted.length) return;

    // Swap orders
    const copy = [...sorted];
    const temp = copy[index].order;
    copy[index].order = copy[newIdx].order;
    copy[newIdx].order = temp;

    setBanners(prev => {
      return prev.map(b => {
        const found = copy.find(x => x.id === b.id);
        return found ? found : b;
      });
    });
    addAuditLog('Reordenou Banners', 'Site Banners', 'Alterou a disposição dos banners no carrossel institucional');
  };

  const BannersSorted = () => {
    return [...banners].sort((a,b) => a.order - b.order);
  };


  // ==========================================
  // VALUES HANDLERS
  // ==========================================
  const handleOpenValueModal = (val: Partial<ValueItem> | null) => {
    setActiveValue(val || {
      id: '',
      title: '',
      description: '',
      order: values.length + 1
    });
    setValueModalOpen(true);
  };

  const handleSaveValue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeValue) return;

    if (activeValue.id) {
      setValues(prev => prev.map(v => v.id === activeValue.id ? (activeValue as ValueItem) : v));
      addAuditLog('Editou Valor Institucional', 'Valores', `Alterou valor: ${activeValue.title}`);
    } else {
      const newVal = { ...activeValue, id: `val-${Date.now()}` } as ValueItem;
      setValues(prev => [...prev, newVal]);
      addAuditLog('Criou Valor Institucional', 'Valores', `Criou valor: ${newVal.title}`);
    }
    setValueModalOpen(false);
  };

  const handleDeleteValue = (id: string, name: string) => {
    setValues(prev => prev.filter(v => v.id !== id));
    addAuditLog('Deletou Valor', 'Valores', `Deletou valor: ${name}`);
  };


  // ==========================================
  // TIMELINE HANDLERS
  // ==========================================
  const handleOpenTimelineModal = (time: Partial<TimelineEvent> | null) => {
    setActiveTimeline(time || {
      id: '',
      year: '',
      title: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=800&q=80',
      order: timeline.length + 1
    });
    setTimelineModalOpen(true);
  };

  const handleSaveTimeline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTimeline) return;

    if (activeTimeline.id) {
      setTimeline(prev => prev.map(t => t.id === activeTimeline.id ? (activeTimeline as TimelineEvent) : t));
      addAuditLog('Editou Linha do Tempo', 'Timeline', `Editou marco ${activeTimeline.year}: ${activeTimeline.title}`);
    } else {
      const newTime = { ...activeTimeline, id: `time-${Date.now()}` } as TimelineEvent;
      setTimeline(prev => [...prev, newTime].sort((a,b) => Number(a.year) - Number(b.year)));
      addAuditLog('Criou Linha do Tempo', 'Timeline', `Criou marco ${newTime.year}: ${newTime.title}`);
    }
    setTimelineModalOpen(false);
  };

  const handleDeleteTimeline = (id: string, year: string) => {
    setTimeline(prev => prev.filter(t => t.id !== id));
    addAuditLog('Deletou Linha do Tempo', 'Timeline', `Deletou marco histórico do ano ${year}`);
  };

  return (
    <div className="space-y-6 p-6 animate-fade-in select-none">
      
      {/* CMS Site Top Section Header */}
      <div className="pb-4 border-b border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold font-sans text-neutral-100 tracking-tight flex items-center">
            <Globe className="mr-2 text-[#0B4DA2]" size={20} />
            Editor CMS do Site Institucional
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Controle todo o conteúdo visível na página pública oficial sem precisar digitar uma única linha de código.
          </p>
        </div>

        {/* Tab Selection Row */}
        <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded-lg">
          {(['banners', 'stats', 'sobre', 'timeline'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSubTab(tab)}
              className={`p-1.5 px-3 rounded-md text-xs font-semibold cursor-pointer transition-all ${
                subTab === tab 
                  ? 'bg-[#0B4DA2] text-white shadow' 
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {tab === 'banners' && 'Hero Banners'}
              {tab === 'stats' && 'Métricas & CTA'}
              {tab === 'sobre' && 'Quem Somos'}
              {tab === 'timeline' && 'Linha do Tempo'}
            </button>
          ))}
        </div>
      </div>

      {/* ==========================================================
          SUBTAB 1: HERO BANNERS CAROUSEL CRUD
          ========================================================== */}
      {subTab === 'banners' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-neutral-900/40 p-4 border border-neutral-800 rounded-xl">
            <div>
              <h3 className="text-sm font-bold text-neutral-200">Banners Rotativos Principais</h3>
              <p className="text-[11px] text-neutral-500 mt-0.5">Disposição sequencial de imagens na capa do site público.</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenBannerModal(null)}
              className="p-2 px-3 bg-gradient-to-r from-[#0B4DA2] to-blue-750 text-white rounded-lg text-xs font-semibold cursor-pointer flex items-center shadow-lg"
            >
              <Plus size={14} className="mr-1.5" /> Adicionar Banner
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BannersSorted().map((b, idx) => (
              <div 
                key={b.id} 
                className="rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 flex flex-col justify-between"
              >
                {/* Visual Banner Preview Container */}
                <div className="h-40 relative bg-neutral-950 flex items-center justify-center">
                  <img 
                    src={b.imageDesktop} 
                    alt={b.title} 
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-35" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                  <div className="relative p-4 text-center z-10 max-w-sm">
                    <span className="text-[8px] font-mono p-0.5 px-1.5 rounded-full bg-neutral-900 text-amber-400 uppercase tracking-widest font-bold">
                      Slide {b.order} • {b.status}
                    </span>
                    <h4 className="text-sm font-bold text-neutral-100 font-sans tracking-tight mt-1.5 line-clamp-1">{b.title}</h4>
                    <p className="text-[10px] text-neutral-300 mt-1 line-clamp-2">{b.subtitle}</p>
                  </div>
                </div>

                {/* Info and Actions */}
                <div className="p-4 bg-neutral-950 border-t border-neutral-850 flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveBanner(idx, 'up')}
                      className="p-1.5 bg-neutral-900 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ArrowUp size={12} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === BannersSorted().length - 1}
                      onClick={() => handleMoveBanner(idx, 'down')}
                      className="p-1.5 bg-neutral-900 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ArrowDown size={12} />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleDuplicateBanner(b)}
                      className="p-1.5 bg-neutral-900 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white flex items-center text-[10px] uppercase font-bold tracking-wider font-mono cursor-pointer"
                    >
                      <Copy size={11} className="mr-1" /> Copiar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenBannerModal(b)}
                      className="p-1.5 bg-neutral-900 hover:bg-neutral-800 rounded text-[#F2C94C] hover:text-amber-300 transition-all cursor-pointer"
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBanner(b.id, b.title)}
                      className="p-1.5 bg-neutral-900 hover:bg-rose-950 rounded text-rose-400 hover:text-rose-200 transition-all cursor-pointer"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==========================================================
          SUBTAB 2: GLOBAL METRICS COUNTER AND CTA PANEL
          ========================================================== */}
      {subTab === 'stats' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Section A: Statistics editing form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              addAuditLog('Alterou Estatísticas', 'Métricas', 'Reconfigurou contadores de impacto público');
              alert('Métricas atualizadas com sucesso!');
            }}
            className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4"
          >
            <div className="flex items-center space-x-2 pb-2 border-b border-neutral-850">
              <BarChart3 className="text-[#F2C94C]" size={15} />
              <h3 className="text-sm font-bold text-neutral-250">Editar Contadores de Desempenho</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Total Alunos Cadastrados</label>
                <input 
                  type="number"
                  value={statistics.studentsCount}
                  onChange={(e) => setStatistics(prev => ({ ...prev, studentsCount: Number(e.target.value) }))}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Membros do Corpo Docente</label>
                <input 
                  type="number"
                  value={statistics.professorsCount}
                  onChange={(e) => setStatistics(prev => ({ ...prev, professorsCount: Number(e.target.value) }))}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Eventos Ativos Agendados</label>
                <input 
                  type="number"
                  value={statistics.eventsCount}
                  onChange={(e) => setStatistics(prev => ({ ...prev, eventsCount: Number(e.target.value) }))}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2] font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Apresentações Totais</label>
                <input 
                  type="number"
                  value={statistics.presentationsCount}
                  onChange={(e) => setStatistics(prev => ({ ...prev, presentationsCount: Number(e.target.value) }))}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2] font-mono"
                />
              </div>

              <div className="col-span-2">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Anos de Atuação da Filarmônica</label>
                <input 
                  type="number"
                  value={statistics.yearsActive}
                  onChange={(e) => setStatistics(prev => ({ ...prev, yearsActive: Number(e.target.value) }))}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2] font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full p-2 bg-[#0B4DA2] text-xs font-semibold rounded text-white flex justify-center hover:bg-blue-750 transition-all select-none cursor-pointer"
            >
              Confirmar Alterações
            </button>
          </form>

          {/* Section B: Call to Action (CTA) Editor */}
          <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4">
            <div className="flex items-center space-x-2 pb-2 border-b border-neutral-850">
              <Sparkles className="text-indigo-400" size={15} />
              <h3 className="text-sm font-bold text-neutral-200">Chamada Para Ação da Home (CTA)</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Título do Box</label>
                <input 
                  type="text" 
                  value={ctaTitle} 
                  onChange={(e) => setCtaTitle(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Texto de Apoio</label>
                <textarea 
                  value={ctaText} 
                  onChange={(e) => setCtaText(e.target.value)}
                  rows={2}
                  className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Rótulo do Botão</label>
                  <input 
                    type="text" 
                    value={ctaBtn} 
                    onChange={(e) => setCtaBtn(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Link Relativo</label>
                  <input 
                    type="text" 
                    defaultValue="#interesse"
                    disabled
                    className="w-full bg-neutral-950/40 border border-neutral-850 text-neutral-500 p-2 text-xs rounded font-mono"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                addAuditLog('Alterou CTA da Home', 'Métricas', `Editou chamada principal: ${ctaTitle}`);
                alert('Conteúdo CTA salvo no CMS com sucesso!');
              }}
              className="w-full p-2 bg-gradient-to-r from-neutral-800 to-neutral-900 border border-neutral-700 text-xs font-semibold rounded text-neutral-200 hover:text-white transition-all select-none cursor-pointer"
            >
              Salvar Configuração CTA
            </button>
          </div>

        </div>
      )}

      {/* ==========================================================
          SUBTAB 3: ABOUT US ("SOBRE NÓS") AND CORE VALUES CMS
          ========================================================== */}
      {subTab === 'sobre' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Primary Content fields */}
            <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F2C94C] pb-2 border-b border-neutral-850">Sobre Nós: Conteúdo Principal</h3>
              
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Título Principal</label>
                  <input 
                    type="text"
                    value={sobreTitulo}
                    onChange={(e) => setSobreTitulo(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Foco de Linha (Subtítulo)</label>
                  <input 
                    type="text"
                    value={sobreSub}
                    onChange={(e) => setSobreSub(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Texto Descritivo Histórico</label>
                  <textarea 
                    value={sobreDesc}
                    onChange={(e) => setSobreDesc(e.target.value)}
                    rows={4}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-[#0B4DA2]"
                  />
                </div>
              </div>
            </div>

            {/* Mission and Vision box */}
            <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#F2C94C] pb-2 border-b border-neutral-850">Missão & Visão Institucional</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Nossa Missão</label>
                  <textarea 
                    value={missao}
                    onChange={(e) => setMissao(e.target.value)}
                    rows={2}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Nossa Visão</label>
                  <textarea 
                    value={visao}
                    onChange={(e) => setVisao(e.target.value)}
                    rows={2}
                    className="w-full bg-neutral-950 border border-neutral-850 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    addAuditLog('Salvou Conteúdo Sobre Nós', 'Quem Somos', 'Alterou textos principais, missão e visão da filarmônica');
                    alert('Textos institucionais do Sobre Nós salvos no CMS!');
                  }}
                  className="w-full p-2 bg-[#0B4DA2] text-white font-semibold text-xs rounded select-none cursor-pointer hover:bg-blue-750"
                >
                  Salvar Textos Institucionais
                </button>
              </div>
            </div>
          </div>

          {/* ValueItems CRUD inside About subtab */}
          <div className="p-5 rounded-xl bg-neutral-900/50 border border-neutral-800 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-neutral-800">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">Valores Organizacionais de Apoio</h3>
              <button
                type="button"
                onClick={() => handleOpenValueModal(null)}
                className="p-1 px-3 bg-neutral-800 text-[#F2C94C] border border-neutral-700 rounded text-[10px] font-bold uppercase tracking-wider cursor-pointer"
              >
                + Adicionar Novo Valor
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {values.sort((a,b)=>a.order-b.order).map((val) => (
                <div key={val.id} className="p-4 bg-neutral-900 border border-neutral-800 rounded-lg flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] text-amber-400 font-mono tracking-wider font-bold uppercase mb-1">Item {val.order}</div>
                    <h4 className="text-xs font-bold text-neutral-100">{val.title}</h4>
                    <p className="text-[10.5px] text-neutral-400 mt-1">{val.description}</p>
                  </div>
                  <div className="mt-4 pt-2 border-t border-neutral-850 flex items-center justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => handleOpenValueModal(val)}
                      className="text-[10px] font-bold text-[#F2C94C] hover:underline"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteValue(val.id, val.title)}
                      className="text-[10px] font-bold text-rose-400 hover:underline"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==========================================================
          SUBTAB 4: TIMELINE MARKS CRUD (DRAG & DROP ORDER)
          ========================================================== */}
      {subTab === 'timeline' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
            <div>
              <h3 className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest">Cronologia e Linha do Tempo</h3>
              <p className="text-[11px] text-neutral-400 mt-0.5">Defina os anos de marcos importantes que moldaram nossa história.</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenTimelineModal(null)}
              className="p-2 px-3 bg-[#0B4DA2] text-white rounded text-xs font-semibold cursor-pointer"
            >
              + Adicionar Ano Histórico
            </button>
          </div>

          <div className="space-y-4">
            {timeline.sort((a,b)=>Number(a.year)-Number(b.year)).map((time, idx) => (
              <div 
                key={time.id} 
                className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 flex flex-col md:flex-row gap-4 items-center justify-between"
              >
                <div className="flex flex-col md:flex-row gap-4 items-center min-w-0 flex-1">
                  {/* Landmark Year indicator */}
                  <div className="text-xl md:text-2xl font-bold font-mono text-[#F2C94C] leading-none shrink-0 w-20 text-center md:text-left">
                    {time.year}
                  </div>
                  {time.image && (
                    <img 
                      src={time.image} 
                      alt={time.title} 
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-cover rounded border border-neutral-850" 
                    />
                  )}
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-neutral-100">{time.title}</h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-2 mt-0.5">{time.description}</p>
                  </div>
                </div>

                {/* Timeline Controls */}
                <div className="flex items-center space-x-2 shrink-0">
                  <span className="text-[9px] font-mono text-neutral-600 bg-neutral-950 p-1 px-2 mb-1.5 rounded-sm">Ordem: {time.order}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenTimelineModal(time)}
                    className="p-1 px-3 bg-neutral-800 hover:bg-neutral-750 text-[#F2C94C] border border-neutral-700 rounded text-[10px] font-mono leading-none cursor-pointer"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteTimeline(time.id, time.year)}
                    className="p-1 px-3 bg-neutral-800 hover:bg-rose-950 text-rose-400 border border-neutral-700 rounded text-[10px] font-mono leading-none cursor-pointer"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* ==========================================
          MODALS ENGINES
          ========================================== */}
      
      {/* Modal 1: Banner CRUD Edit */}
      {bannerModalOpen && activeBanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 animate-fade-in">
          <form 
            onSubmit={handleSaveBanner}
            className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="bg-neutral-950 p-4 border-b border-neutral-800 flex justify-between items-center">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-500">
                {activeBanner.id ? 'Modificar Banner Existente' : 'Adicionar Novo Slider Capa'}
              </h3>
              <button 
                type="button" 
                onClick={() => setBannerModalOpen(false)} 
                className="text-neutral-400 hover:text-white"
              >
                Fechar
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Título do Banner</label>
                  <input 
                    type="text" 
                    required
                    value={activeBanner.title || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, title: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Subtítulo (Destaque Médio)</label>
                  <input 
                    type="text" 
                    value={activeBanner.subtitle || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, subtitle: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Corpo do Texto Principal (Breve Resumo)</label>
                <textarea 
                  value={activeBanner.text || ''} 
                  onChange={(e) => setActiveBanner({ ...activeBanner, text: e.target.value })}
                  rows={2}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Image desktop and mobile inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500">Upload Imagem Desk / Mobile</label>
                  <ImageUploader 
                    onUploadSuccess={(url) => setActiveBanner({ ...activeBanner, imageDesktop: url, imageMobile: url })} 
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Link URL da Imagem Desktop</label>
                    <input 
                      type="text" 
                      value={activeBanner.imageDesktop || ''} 
                      onChange={(e) => setActiveBanner({ ...activeBanner, imageDesktop: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Link URL da Imagem Mobile</label>
                    <input 
                      type="text" 
                      value={activeBanner.imageMobile || ''} 
                      onChange={(e) => setActiveBanner({ ...activeBanner, imageMobile: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons and links */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#0B4DA2] mb-1">Rótulo Botão Primário</label>
                  <input 
                    type="text" 
                    value={activeBanner.primaryBtnText || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, primaryBtnText: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-[#0B4DA2] mb-1">Link Botão Primário</label>
                  <input 
                    type="text" 
                    value={activeBanner.primaryBtnLink || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, primaryBtnLink: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-505 mb-1">Rótulo Botão Secundário</label>
                  <input 
                    type="text" 
                    value={activeBanner.secondaryBtnText || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, secondaryBtnText: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-505 mb-1">Link Botão Secundário</label>
                  <input 
                    type="text" 
                    value={activeBanner.secondaryBtnLink || ''} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, secondaryBtnLink: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Disposição de Ordem</label>
                  <input 
                    type="number" 
                    value={activeBanner.order || 0} 
                    onChange={(e) => setActiveBanner({ ...activeBanner, order: Number(e.target.value) })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 p-2 text-xs rounded focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-1">Status de Publicação</label>
                  <select
                    value={activeBanner.status || 'draft'}
                    onChange={(e) => setActiveBanner({ ...activeBanner, status: e.target.value as any })}
                    className="w-full bg-neutral-950 border border-neutral-800 text-neutral-400 p-2 text-xs rounded focus:outline-none"
                  >
                    <option value="active">Ativo (Publicado)</option>
                    <option value="draft">Rascunho</option>
                    <option value="scheduled">Agendado</option>
                  </select>
                </div>
              </div>

            </div>

            <div className="bg-neutral-950 p-4 border-t border-neutral-800 flex justify-end space-x-3">
              <button 
                type="button" 
                onClick={() => setBannerModalOpen(false)}
                className="p-1.5 px-4 bg-neutral-900 text-xs rounded hover:bg-neutral-800 cursor-pointer"
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="p-1.5 px-6 bg-[#0B4DA2] text-xs font-semibold text-white rounded hover:bg-blue-750 cursor-pointer"
              >
                Confirmar e Salvar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 2: Values Items Add/Edit */}
      {valueModalOpen && activeValue && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in">
          <form 
            onSubmit={handleSaveValue}
            className="w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="bg-neutral-950 p-4 border-b border-neutral-800 flex justify-between items-center">
              <h3 className="text-xs font-mono font-bold uppercase text-[#F2C94C] tracking-wider">
                {activeValue.id ? 'Alterar Valor' : 'Adicionar Novo Valor'}
              </h3>
              <button type="button" onClick={() => setValueModalOpen(false)} className="text-neutral-400">Fechar</button>
            </div>
            
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Nome do Valor</label>
                <input 
                  type="text" 
                  required
                  value={activeValue.title || ''}
                  onChange={(e) => setActiveValue({ ...activeValue, title: e.target.value })}
                  className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Descrição Explicativa</label>
                <textarea 
                  value={activeValue.description || ''}
                  onChange={(e) => setActiveValue({ ...activeValue, description: e.target.value })}
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Ordem</label>
                <input 
                  type="number" 
                  value={activeValue.order || 0}
                  onChange={(e) => setActiveValue({ ...activeValue, order: Number(e.target.value) })}
                  className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-neutral-950 p-3 border-t border-neutral-800 flex justify-end space-x-2">
              <button type="button" onClick={() => setValueModalOpen(false)} className="text-xs text-neutral-400 px-3 py-1 bg-neutral-900 rounded">Cancelar</button>
              <button type="submit" className="text-xs text-white px-5 py-1 bg-[#0B4DA2] rounded">Salvar Valor</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal 3: Timeline Marks Create/Update */}
      {timelineModalOpen && activeTimeline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-fade-in">
          <form 
            onSubmit={handleSaveTimeline}
            className="w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden shadow-2xl space-y-4"
          >
            <div className="bg-neutral-950 p-4 border-b border-neutral-800 flex justify-between items-center">
              <h3 className="text-xs font-mono font-bold uppercase text-amber-500 tracking-wider">
                {activeTimeline.id ? 'Alterar Marco Histórico' : 'Adicionar Novo Ano'}
              </h3>
              <button type="button" onClick={() => setTimelineModalOpen(false)} className="text-neutral-400">Fechar</button>
            </div>

            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Ano do Marco (Ex: 2012)</label>
                  <input 
                    type="text" 
                    required
                    value={activeTimeline.year || ''}
                    onChange={(e) => setActiveTimeline({ ...activeTimeline, year: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Título do Evento</label>
                  <input 
                    type="text" 
                    required
                    value={activeTimeline.title || ''}
                    onChange={(e) => setActiveTimeline({ ...activeTimeline, title: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Descrição do Fato Marcante</label>
                <textarea 
                  value={activeTimeline.description || ''}
                  onChange={(e) => setActiveTimeline({ ...activeTimeline, description: e.target.value })}
                  rows={3}
                  className="w-full bg-neutral-950 border border-neutral-820 text-neutral-100 p-2 text-xs rounded focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-1">Upload ou Img Link</label>
                  <input 
                    type="text" 
                    value={activeTimeline.image || ''}
                    onChange={(e) => setActiveTimeline({ ...activeTimeline, image: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-820 text-neutral-500 p-2 text-xs rounded focus:outline-none font-mono"
                    placeholder="Link da imagem..."
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-500 mb-2">Upload Expresso</label>
                  <ImageUploader 
                    onUploadSuccess={(url) => setActiveTimeline({ ...activeTimeline, image: url })} 
                  />
                </div>
              </div>
            </div>

            <div className="bg-neutral-950 p-3 border-t border-neutral-800 flex justify-end space-x-2">
              <button type="button" onClick={() => setTimelineModalOpen(false)} className="text-xs text-neutral-400 px-3 py-1 bg-neutral-900 rounded">Cancelar</button>
              <button type="submit" className="text-xs text-white px-5 py-1 bg-[#0B4DA2] rounded">Salvar Marco</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
