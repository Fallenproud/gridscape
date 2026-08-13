import React, { useState, useEffect } from 'react';
import { 
  Folder, 
  FileText, 
  Plus, 
  Search, 
  Download, 
  Trash2, 
  Edit3, 
  Save, 
  Database, 
  Tag, 
  Clock, 
  Code, 
  Check, 
  X, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  BarChart3,
  Clapperboard,
  LayoutGrid,
  FileCode,
  Sparkles,
  Layers,
  HardDrive
} from 'lucide-react';
import { StoredAsset } from '../types';
import { getStoredAssets, saveAsset, deleteAsset, exportAssetAsFile, exportFolderAsZipJson } from '../utils/storage';

export const UserStorageEngine: React.FC = () => {
  const [assets, setAssets] = useState<StoredAsset[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string>('All Assets');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<StoredAsset | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedContent, setEditedContent] = useState('');
  const [editedTags, setEditedTags] = useState('');
  const [editedFolder, setEditedFolder] = useState('');
  const [showNewDocModal, setShowNewDocModal] = useState(false);
  const [showMigrationModal, setShowMigrationModal] = useState(false);

  // New Document state
  const [newTitle, setNewTitle] = useState('');
  const [newFolder, setNewFolder] = useState('Custom Docs');
  const [newContent, setNewContent] = useState('# New Document\n\nStart typing your research, notes, or code scaffold here...');
  const [newTags, setNewTags] = useState('custom, research');

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = () => {
    const loaded = getStoredAssets();
    setAssets(loaded);
    if (loaded.length > 0 && !selectedAsset) {
      setSelectedAsset(loaded[0]);
    }
  };

  const folders = ['All Assets', 'TICKR++ Reports', 'Data Analytics', 'Omni Vibe Reels', 'Gridscape Concepts', 'Custom Docs'];

  const filteredAssets = assets.filter(asset => {
    const matchesFolder = selectedFolder === 'All Assets' || asset.folder === selectedFolder;
    const matchesSearch = searchQuery === '' || 
      asset.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      asset.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleSelectAsset = (asset: StoredAsset) => {
    setSelectedAsset(asset);
    setIsEditing(false);
  };

  const handleStartEdit = () => {
    if (!selectedAsset) return;
    setEditedTitle(selectedAsset.title);
    setEditedContent(selectedAsset.content);
    setEditedTags(selectedAsset.tags.join(', '));
    setEditedFolder(selectedAsset.folder);
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (!selectedAsset) return;
    const tagsArray = editedTags.split(',').map(t => t.trim()).filter(Boolean);
    const updated = saveAsset({
      ...selectedAsset,
      title: editedTitle,
      content: editedContent,
      tags: tagsArray,
      folder: editedFolder
    });
    setSelectedAsset(updated);
    setIsEditing(false);
    loadAssets();
  };

  const handleDeleteAsset = (id: string) => {
    if (confirm('Are you sure you want to delete this asset from storage?')) {
      deleteAsset(id);
      loadAssets();
      setSelectedAsset(null);
    }
  };

  const handleCreateNewDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created = saveAsset({
      title: newTitle,
      folder: newFolder,
      content: newContent,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
      engine: 'custom',
      type: 'document'
    });
    loadAssets();
    setSelectedAsset(created);
    setShowNewDocModal(false);
    setNewTitle('');
  };

  const getEngineIcon = (engine: string) => {
    switch (engine) {
      case 'tickr': return <TrendingUp className="w-3.5 h-3.5 text-blue-400" />;
      case 'data-analyst': return <BarChart3 className="w-3.5 h-3.5 text-purple-400" />;
      case 'omni-studio': return <Clapperboard className="w-3.5 h-3.5 text-rose-400" />;
      case 'gridscape': return <LayoutGrid className="w-3.5 h-3.5 text-amber-400" />;
      default: return <FileText className="w-3.5 h-3.5 text-emerald-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-4 md:p-8 font-sans overflow-y-auto">
      <div className="max-w-7xl mx-auto space-y-6 pt-2 pb-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs mb-1">
              <HardDrive className="w-4 h-4" />
              <span>PERSISTENT USER ASSETS & SCRAWL ENGINE STORAGE</span>
            </div>
            <h1 className="text-3xl font-black font-tomorrow text-white">
              User Asset <span className="text-emerald-500">Library</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMigrationModal(true)}
              className="px-3.5 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Database className="w-4 h-4 text-emerald-400" />
              <span>Storage Migration Architecture</span>
            </button>

            <button
              onClick={() => setShowNewDocModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold flex items-center gap-2 transition-colors cursor-pointer shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>New Doc / Scaffold</span>
            </button>
          </div>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
          
          {/* Folders & Asset Tree (4 cols) */}
          <div className="lg:col-span-4 bg-neutral-900 border border-neutral-800 rounded-2xl p-4 flex flex-col justify-between space-y-4">
            
            <div className="space-y-4">
              {/* Folder Pills */}
              <div className="space-y-1">
                <div className="text-[10px] font-mono text-neutral-400 uppercase mb-2 px-1">
                  Structured Folders
                </div>
                <div className="space-y-1">
                  {folders.map(f => {
                    const count = assets.filter(a => f === 'All Assets' || a.folder === f).length;
                    return (
                      <button
                        key={f}
                        onClick={() => setSelectedFolder(f)}
                        className={`w-full px-3 py-2 rounded-xl text-xs font-mono flex items-center justify-between transition-all cursor-pointer ${
                          selectedFolder === f 
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-800 font-bold' 
                            : 'text-neutral-400 hover:bg-neutral-950 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Folder className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{f}</span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-black/60 border border-neutral-800 text-neutral-400">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search Bar */}
              <div className="flex items-center bg-black border border-neutral-800 rounded-xl px-3 py-2 text-xs">
                <Search className="w-3.5 h-3.5 text-neutral-500 mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter assets by title, tag, content..."
                  className="bg-transparent border-none text-white outline-none w-full font-mono text-xs"
                />
              </div>

              {/* Assets List */}
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {filteredAssets.length === 0 ? (
                  <div className="text-center py-8 text-xs font-mono text-neutral-500">
                    No assets found in {selectedFolder}.
                  </div>
                ) : (
                  filteredAssets.map(asset => {
                    const isSelected = selectedAsset?.id === asset.id;
                    return (
                      <button
                        key={asset.id}
                        onClick={() => handleSelectAsset(asset)}
                        className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected 
                            ? 'border-emerald-500 bg-neutral-800 shadow-md' 
                            : 'border-neutral-800/80 bg-neutral-950 hover:border-neutral-700'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-white mb-1">
                          <div className="flex items-center gap-2 truncate">
                            {getEngineIcon(asset.engine)}
                            <span className="truncate">{asset.title}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[10px] font-mono text-neutral-400 mt-2">
                          <span className="bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">
                            {asset.folder}
                          </span>
                          <span>{new Date(asset.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Folder Export Tool */}
            <button
              onClick={() => exportFolderAsZipJson(selectedFolder, assets)}
              className="w-full bg-neutral-950 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 p-2.5 rounded-xl font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export {selectedFolder} (JSON)</span>
            </button>

          </div>

          {/* Asset Viewer & Document Editor Scaffold (8 cols) */}
          <div className="lg:col-span-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between space-y-4">
            
            {selectedAsset ? (
              <div className="space-y-4 flex-1 flex flex-col">
                
                {/* Header Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 mb-1">
                      {getEngineIcon(selectedAsset.engine)}
                      <span className="uppercase text-emerald-400 font-bold">{selectedAsset.engine} ENGINE</span>
                      <span>•</span>
                      <span>Folder: <strong className="text-neutral-200">{selectedAsset.folder}</strong></span>
                    </div>
                    
                    {!isEditing ? (
                      <h2 className="text-xl font-bold font-tomorrow text-white">
                        {selectedAsset.title}
                      </h2>
                    ) : (
                      <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        className="bg-black border border-emerald-500 text-white font-tomorrow font-bold text-lg px-3 py-1.5 rounded-lg outline-none w-full"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {!isEditing ? (
                      <>
                        <button
                          onClick={handleStartEdit}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => exportAssetAsFile(selectedAsset, 'markdown')}
                          className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Export .MD</span>
                        </button>

                        <button
                          onClick={() => handleDeleteAsset(selectedAsset.id)}
                          className="p-1.5 bg-neutral-800 hover:bg-rose-950 text-neutral-400 hover:text-rose-400 rounded-lg text-xs transition-colors cursor-pointer"
                          title="Delete Asset"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={handleSaveEdit}
                          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          <span>Save Changes</span>
                        </button>

                        <button
                          onClick={() => setIsEditing(false)}
                          className="px-3 py-1.5 bg-neutral-800 text-neutral-400 hover:text-white rounded-lg text-xs font-mono transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Edit Form Extras */}
                {isEditing && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-neutral-950 p-3 rounded-xl border border-neutral-800 font-mono text-xs">
                    <div>
                      <label className="text-[10px] text-neutral-400 uppercase block mb-1">Folder</label>
                      <select
                        value={editedFolder}
                        onChange={(e) => setEditedFolder(e.target.value)}
                        className="w-full bg-black border border-neutral-800 text-white rounded-lg p-2 outline-none"
                      >
                        {folders.filter(f => f !== 'All Assets').map(f => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] text-neutral-400 uppercase block mb-1">Tags (Comma Separated)</label>
                      <input
                        type="text"
                        value={editedTags}
                        onChange={(e) => setEditedTags(e.target.value)}
                        className="w-full bg-black border border-neutral-800 text-white rounded-lg p-2 outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Content Document Scaffold */}
                <div className="flex-1 min-h-[350px] bg-black rounded-xl border border-neutral-800 p-4 font-mono text-xs overflow-y-auto">
                  {!isEditing ? (
                    <pre className="text-neutral-200 whitespace-pre-wrap leading-relaxed font-sans">
                      {selectedAsset.content}
                    </pre>
                  ) : (
                    <textarea
                      value={editedContent}
                      onChange={(e) => setEditedContent(e.target.value)}
                      className="w-full h-full min-h-[300px] bg-transparent text-emerald-300 font-mono text-xs outline-none resize-none leading-relaxed"
                    />
                  )}
                </div>

                {/* Tags Footer */}
                <div className="flex items-center gap-2 font-mono text-xs text-neutral-400 pt-2 border-t border-neutral-800">
                  <Tag className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Tags:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedAsset.tags.map((t, idx) => (
                      <span key={idx} className="bg-neutral-950 text-neutral-300 border border-neutral-800 px-2 py-0.5 rounded text-[10px]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 text-neutral-500 font-mono text-xs space-y-2">
                <FileCode className="w-12 h-12 text-neutral-700 mb-2" />
                <div>Select an asset from the left folder library to view and edit.</div>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* New Document Modal */}
      {showNewDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-neutral-900 border border-neutral-700 text-white w-full max-w-xl rounded-2xl p-6 space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setShowNewDocModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded bg-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl font-bold font-tomorrow">Create Custom Document / Code Scaffold</h3>

            <form onSubmit={handleCreateNewDoc} className="space-y-4 font-mono text-xs">
              <div>
                <label className="text-[10px] text-neutral-400 uppercase block mb-1">Document Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. SEC Research Synthesis & Strategy..."
                  required
                  className="w-full bg-black border border-neutral-800 text-white rounded-xl p-3 outline-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase block mb-1">Target Folder</label>
                <select
                  value={newFolder}
                  onChange={(e) => setNewFolder(e.target.value)}
                  className="w-full bg-black border border-neutral-800 text-white rounded-xl p-3 outline-none"
                >
                  {folders.filter(f => f !== 'All Assets').map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase block mb-1">Content / Markdown / Code</label>
                <textarea
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  rows={8}
                  className="w-full bg-black border border-neutral-800 text-emerald-300 font-mono rounded-xl p-3 outline-none resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] text-neutral-400 uppercase block mb-1">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  className="w-full bg-black border border-neutral-800 text-white rounded-xl p-3 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl transition-colors cursor-pointer"
              >
                Save to Storage Library
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Storage Migration Architecture Modal */}
      {showMigrationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-neutral-900 border border-neutral-700 text-white w-full max-w-2xl rounded-2xl p-6 space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setShowMigrationModal(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-white p-1 rounded bg-neutral-800"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs">
              <Database className="w-4 h-4" />
              <span>PERSISTENT STORAGE ARCHITECTURE & MIGRATION PATHS</span>
            </div>

            <h3 className="text-2xl font-bold font-tomorrow">Storage Engine Configurations</h3>
            
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Currently connected to local browser storage (IndexedDB / LocalStorage) with instant sync. Select or upgrade to cloud databases for team synchronization and cross-device persistence.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-neutral-950 border border-emerald-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-emerald-400">
                  <span>Local Browser Storage</span>
                  <span className="bg-emerald-950 px-2 py-0.5 rounded text-[10px]">ACTIVE</span>
                </div>
                <p className="text-[11px] text-neutral-400">
                  Zero latency, instant local state persistence via IndexedDB & LocalStorage. Safe offline operation.
                </p>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-blue-400">
                  <span>Firebase / Firestore</span>
                  <span className="bg-blue-950 px-2 py-0.5 rounded text-[10px]">READY</span>
                </div>
                <p className="text-[11px] text-neutral-400">
                  Realtime cloud synchronization, Google Authentication, multi-user document sharing.
                </p>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-purple-400">
                  <span>Browser SQLite / WASM</span>
                  <span className="bg-purple-950 px-2 py-0.5 rounded text-[10px]">MIGRATION READY</span>
                </div>
                <p className="text-[11px] text-neutral-400">
                  Embedded SQLite database compiled to WebAssembly for relational SQL queries client-side.
                </p>
              </div>

              <div className="bg-neutral-950 border border-neutral-800 p-4 rounded-xl space-y-2">
                <div className="flex items-center justify-between font-mono text-xs font-bold text-amber-400">
                  <span>Supabase PostgreSQL</span>
                  <span className="bg-amber-950 px-2 py-0.5 rounded text-[10px]">MIGRATION READY</span>
                </div>
                <p className="text-[11px] text-neutral-400">
                  Relational PostgreSQL database with row-level security and vector embeddings for AI semantic search.
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowMigrationModal(false)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs px-5 py-2.5 rounded-xl cursor-pointer"
              >
                Close Storage Architecture
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
