'use client';

import { useState } from 'react';
import { EnrichedCollection } from '@/lib/collection-utils';
import NFTCard from './NFTCard';
import { Grid, List, ArrowLeft, X } from 'lucide-react';
import Image from 'next/image';

interface GalleryProps {
  initialCollections: EnrichedCollection[];
}

type SortOption = 'date-asc' | 'date-desc' | 'name' | 'price-asc' | 'price-desc';

export default function Gallery({ initialCollections }: GalleryProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<Set<string>>(new Set());
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('price-asc');

  const handleToggleCollection = (slug: string) => {
    const newSlugs = new Set(selectedSlugs);
    if (newSlugs.has(slug)) {
      newSlugs.delete(slug);
    } else {
      newSlugs.add(slug);
    }
    setSelectedSlugs(newSlugs);
  };

  const handleSelectAll = () => {
    setSelectedSlugs(new Set(initialCollections.map(c => c.slug)));
  };

  const allNFTs = initialCollections
    .flatMap(c => c.nfts);

  const filteredNFTs = allNFTs
    .filter(nft => selectedSlugs.size === 0 || selectedSlugs.has(nft.collection));

  const sortedNFTs = [...filteredNFTs].sort((a, b) => {
    switch (sortBy) {
      case 'date-desc': {
        const timeA = new Date(a.updated_at).getTime();
        const timeB = new Date(b.updated_at).getTime();
        if (timeA === timeB) {
          return Number(b.identifier) - Number(a.identifier);
        }
        return timeB - timeA;
      }
      case 'date-asc': {
        const timeA = new Date(a.updated_at).getTime();
        const timeB = new Date(b.updated_at).getTime();
        if (timeA === timeB) {
          return Number(a.identifier) - Number(b.identifier);
        }
        return timeA - timeB;
      }
      case 'name':
        return a.name.localeCompare(b.name);
      case 'price-asc': {
        const pA = a.price?.amount ?? Infinity;
        const pB = b.price?.amount ?? Infinity;
        return pA - pB;
      }
      case 'price-desc':
        return (b.price?.amount || 0) - (a.price?.amount || 0);
      default:
        return 0;
    }
  });

  const showCollectionGrid = selectedSlugs.size === 0;

  if (showCollectionGrid) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center px-4 md:px-0">
          <div>
            <h2 className="text-2xl font-bold text-white">Collections</h2>
            <span className="text-white/60 text-sm">Select a collection to view art</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-0">
          {initialCollections.map((collection) => (
            <button
              key={collection.slug}
              type="button"
              onClick={() => handleToggleCollection(collection.slug)}
              className="text-left cursor-pointer group relative block overflow-hidden rounded-2xl glassmorphism hover:border-primary/40 transition-all duration-300 transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-black/40 relative">
                {collection.coverImage ? (
                  <Image
                    src={collection.coverImage}
                    alt={collection.name}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/40">
                    No Cover
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 transition-opacity" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-md">{collection.name}</h3>
                <p className="text-white/90 font-medium bg-white/15 border border-white/15 inline-block px-2.5 py-1 rounded-md text-xs backdrop-blur-md">
                  {collection.nfts.length} Items
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between px-4 md:px-0">
        <button
          type="button"
          onClick={() => setSelectedSlugs(new Set())}
          className="inline-flex items-center text-white/80 hover:text-white font-medium transition-colors glassmorphism px-4 py-2 rounded-lg hover:border-primary/40"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Collections
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8 px-4 md:px-0">
        {/* Sidebar */}
        <div className="w-full md:w-64 shrink-0 space-y-6">
          <div className="glassmorphism p-4 rounded-xl sticky top-20 max-h-[calc(100vh-6rem)] flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10 shrink-0">
              <h3 className="font-bold text-white">Filter Collections</h3>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-xs text-primary hover:text-white font-medium"
                >
                  Select All
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSlugs(new Set())}
                  className="text-xs text-white/50 hover:text-white font-medium"
                >
                  Clear
                </button>
              </div>
            </div>
            <div className="space-y-2 overflow-y-auto pr-1 flex-1">
              {initialCollections.map((c) => {
                const isSelected = selectedSlugs.has(c.slug);
                return (
                  <button
                    type="button"
                    key={c.slug}
                    onClick={() => handleToggleCollection(c.slug)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all ${isSelected ? 'bg-primary text-white shadow-md' : 'bg-white/5 hover:bg-white/10 text-white/80'}`}
                  >
                    <span className="truncate flex-1 text-left">{c.name}</span>
                    <span className={`text-xs py-0.5 px-2 rounded-full ml-2 ${isSelected ? 'bg-white/20 text-white' : 'bg-black/40 text-white/60 border border-white/10'}`}>
                      {c.nfts.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 glassmorphism p-4 rounded-xl">
            <div className="text-sm font-medium text-white/60">
              Showing <span className="font-bold text-white">{sortedNFTs.length}</span> items
            </div>

            <div className="flex gap-4 items-center w-full sm:w-auto justify-end">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort artworks"
                  className="appearance-none pl-4 pr-10 py-2.5 bg-white/5 border border-white/10 text-white text-sm rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer hover:bg-white/10 transition-colors"
                >
                  <option value="price-asc" className="bg-[#0b0b18]">Price: Low to High</option>
                  <option value="price-desc" className="bg-[#0b0b18]">Price: High to Low</option>
                  <option value="date-desc" className="bg-[#0b0b18]">Newest First</option>
                  <option value="date-asc" className="bg-[#0b0b18]">Oldest First</option>
                  <option value="name" className="bg-[#0b0b18]">Name A-Z</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-white/60">
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>

              <div className="flex bg-white/5 border border-white/10 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-primary text-white shadow-sm' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                  title="Grid View"
                  aria-label="Grid View"
                >
                  <Grid size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-primary text-white shadow-sm' : 'text-white/60 hover:text-white hover:bg-white/10'}`}
                  title="List View"
                  aria-label="List View"
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Grid/List */}
          <div className={viewMode === 'grid'
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            : "flex flex-col gap-3"
          }>
            {sortedNFTs.map(nft => (
              <NFTCard key={`${nft.contract}-${nft.identifier}`} nft={nft} viewMode={viewMode} />
            ))}

            {sortedNFTs.length === 0 && (
              <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
                <div className="bg-white/5 p-4 rounded-full mb-4">
                  <X size={32} className="text-white/40" />
                </div>
                <h3 className="text-lg font-medium text-white">No items found</h3>
                <p className="text-white/60 mt-1">Try selecting different collections.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
