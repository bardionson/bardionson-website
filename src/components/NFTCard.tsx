'use client';

import { NFT } from '@/lib/types';
import { ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

interface NFTCardProps {
  nft: NFT;
  viewMode: 'grid' | 'list';
}

export default function NFTCard({ nft, viewMode }: NFTCardProps) {
  const [imgSrc, setImgSrc] = useState(nft.image_url || nft.display_image_url || '/placeholder.png');
  const [error, setError] = useState(false);

  const prices = [...(nft.marketPrices || [])];

  if (prices.length === 0 && nft.price) {
    prices.push({
      market: 'OpenSea',
      amount: nft.price.amount,
      currency: nft.price.currency,
      url: nft.opensea_url,
    });
  }

  if (viewMode === 'list') {
    return (
      <div className="group flex items-center gap-4 glassmorphism rounded-xl hover:border-primary/40 transition-all p-3">
        <div className="w-16 h-16 relative overflow-hidden rounded-lg bg-black/40 shrink-0">
          <Image
            src={error ? '/placeholder.png' : imgSrc}
            alt={nft.name || 'NFT'}
            fill
            unoptimized
            className="object-cover"
            onError={() => { setError(true); setImgSrc('/placeholder.png'); }}
            sizes="(max-width: 64px) 100vw, 64px"
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white truncate">{nft.name || `#${nft.identifier}`}</h3>
          <p className="text-sm text-white/55 truncate">{nft.collection}</p>
        </div>

        <div className="px-4 text-right">
          <span className="text-xs text-white/40 block">Date</span>
          <span className="text-sm font-medium text-white/80">
            {new Date(nft.updated_at).toLocaleDateString()}
          </span>
        </div>

        <div className="text-right px-4 flex flex-col gap-1">
          {prices.length > 0 ? (
            prices.map((p, idx) => (
              <div key={idx} className="text-sm">
                <span className="font-bold text-white">{p.amount} {p.currency}</span>
                <span className="text-xs text-white/50 ml-1">({p.market})</span>
              </div>
            ))
          ) : (
            <span className="text-sm text-white/40">Not Listed</span>
          )}
        </div>

        <div className="text-right flex flex-col items-end gap-1">
          <a
            href={nft.opensea_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-primary hover:text-white transition-colors"
          >
            OpenSea <ExternalLink size={14} className="ml-1" />
          </a>
          {nft.superrare_url && (
            <a
              href={nft.superrare_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-indigo-300 hover:text-white transition-colors"
            >
              SuperRare <ExternalLink size={14} className="ml-1" />
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="group glassmorphism rounded-xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col h-full">
      <div className="aspect-square relative overflow-hidden bg-black/40">
        <Image
          src={error ? '/placeholder.png' : imgSrc}
          alt={nft.name || 'NFT'}
          fill
          unoptimized
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => { setError(true); setImgSrc('/placeholder.png'); }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Price Badges on Image */}
        <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
          {prices.map((p, idx) => (
            <div key={idx} className="bg-black/75 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-bold border border-white/10">
              {p.amount} {p.currency} <span className="opacity-70 font-normal ml-1">{p.market}</span>
            </div>
          ))}
        </div>

        {/* Overlay with Quick Actions */}
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
          <a
            href={nft.opensea_url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-primary-dark transform translate-y-2 group-hover:translate-y-0 transition-all"
          >
            View on OpenSea
          </a>
          {nft.superrare_url && (
            <a
              href={nft.superrare_url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/15 backdrop-blur-md border border-white/25 text-white px-4 py-2 rounded-full font-medium text-sm hover:bg-white/25 transform translate-y-2 group-hover:translate-y-0 transition-all"
            >
              View on SuperRare
            </a>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-white truncate flex-1 pr-2" title={nft.name}>
            {nft.name || `#${nft.identifier}`}
          </h3>
        </div>
        <p className="text-sm text-white/55 mb-auto truncate">{nft.collection}</p>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
          <span className="text-xs text-white/40">
            {new Date(nft.updated_at).toLocaleDateString()}
          </span>
          {prices.length === 0 && (
            <span className="text-xs text-white/30">--</span>
          )}
        </div>
      </div>
    </div>
  );
}
