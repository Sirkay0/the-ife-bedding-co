'use client'

import { useState, useMemo, useEffect, use } from 'react'
import Link from 'next/link'
import {
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  Clock,
  MapPin,
  MessageCircle,
  Award,
  Layers,
  ThermometerSnowflake,
  ArrowRight,
} from 'lucide-react'
import Navbar from '@/components/homepage/navbar'
import { CoverImage } from '@/components/myImage'
import {
  ALL_PRODUCTS,
  getProductBySlug,
  startingPrice,
  productHref,
  getVariantPrimaryImage,
  getVariantGalleryImages,
} from '@/data/products'
import type { Product, ProductVariant } from '@/types/product'
import { useCart } from '@/context/CartContext'

// ─── Constants & Defaults ─────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '2349037618972'

const DEFAULT_HIGHLIGHTS = [
  {
    title: 'Certified Nigerian Quality',
    description: 'Sourced directly from authorized brand factories with verified authentic tags.',
    icon: 'shield',
  },
  {
    title: 'Climate-Adapted Breathability',
    description: 'Engineered for airflow and thermal balance across humid and dry seasons.',
    icon: 'flake',
  },
  {
    title: 'Hypoallergenic Finish',
    description: 'Sanitized materials resistant to dust mites, mildew, and allergens.',
    icon: 'sparkle',
  },
  {
    title: 'Built to Endure',
    description: 'High-resilience construction designed for lasting structural support.',
    icon: 'layers',
  },
]

function formatNaira(amount: number) {
  return '₦' + amount.toLocaleString('en-NG')
}

function getCategoryLabel(category: Product['category']) {
  if (category === 'mattresses') return 'Mattresses'
  if (category === 'pillows') return 'Pillows'
  return 'Bedding & Accessories'
}

// ─── PDP Component ────────────────────────────────────────────────────────────

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const itemSlug = resolvedParams?.slug || 'snoozy-villa'

  const product = useMemo(() => {
    return (
      getProductBySlug(itemSlug) ||
      ALL_PRODUCTS.find((p) => p.id === itemSlug)
    )
  }, [itemSlug])

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="max-w-[720px] mx-auto px-5 py-24 text-center space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            The Ife Bedding Co.
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground">
            Product not found
          </h1>
          <p className="text-sm text-muted-foreground">
            We couldn&apos;t find the product you were looking for. Explore our full collection to discover available mattresses, pillows, and bedding.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Browse All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </main>
      </div>
    )
  }

  return <ProductDetailContent product={product} />
}

function ProductDetailContent({ product }: { product: Product }) {
  const { addItem, openDrawer } = useCart()

  // Group variants by sizeLabel while preserving declared catalog order
  const sizeGroups = useMemo(() => {
    const map = new Map<string, { sizeLabel: string; dimensions: string; variants: ProductVariant[] }>()
    for (const v of product.variants) {
      const existing = map.get(v.sizeLabel)
      if (existing) {
        existing.variants.push(v)
      } else {
        map.set(v.sizeLabel, {
          sizeLabel: v.sizeLabel,
          dimensions: v.dimensions,
          variants: [v],
        })
      }
    }
    return Array.from(map.values())
  }, [product.variants])

  // Prefer 6×6 ft as default initial size if present, otherwise first size in list
  const defaultSizeLabel = useMemo(() => {
    const king = sizeGroups.find((g) => g.sizeLabel.startsWith('6×6'))
    return king ? king.sizeLabel : sizeGroups[0]?.sizeLabel ?? ''
  }, [sizeGroups])

  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [selectedSizeLabel, setSelectedSizeLabel] = useState<string>(defaultSizeLabel)
  const [selectedVariantId, setSelectedVariantId] = useState<string>(() => {
    const group = sizeGroups.find((g) => g.sizeLabel === defaultSizeLabel) || sizeGroups[0]
    return group?.variants[0]?.id ?? product.variants[0]?.id ?? ''
  })
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState<'specs' | 'delivery' | 'warranty'>('specs')
  const [addedNotice, setAddedNotice] = useState(false)

  // Reset selections when navigating between products
  useEffect(() => {
    setActiveImageIndex(0)
    setSelectedSizeLabel(defaultSizeLabel)
    const group = sizeGroups.find((g) => g.sizeLabel === defaultSizeLabel) || sizeGroups[0]
    setSelectedVariantId(group?.variants[0]?.id ?? product.variants[0]?.id ?? '')
    setQuantity(1)
    setAddedNotice(false)
  }, [product.id, defaultSizeLabel, sizeGroups, product.variants])

  const activeSizeGroup = useMemo(() => {
    return sizeGroups.find((g) => g.sizeLabel === selectedSizeLabel) || sizeGroups[0]
  }, [sizeGroups, selectedSizeLabel])

  const activeVariant = useMemo(() => {
    return (
      activeSizeGroup?.variants.find((v) => v.id === selectedVariantId) ||
      activeSizeGroup?.variants[0] ||
      product.variants[0]
    )
  }, [activeSizeGroup, selectedVariantId, product.variants])

  const handleSelectSize = (sizeLabel: string) => {
    setSelectedSizeLabel(sizeLabel)
    const nextGroup = sizeGroups.find((g) => g.sizeLabel === sizeLabel)
    if (!nextGroup) return
    // Try keeping the same thickness label if available for the new size
    const matchingThickness = nextGroup.variants.find(
      (v) => v.thickness === activeVariant?.thickness
    )
    setSelectedVariantId((matchingThickness || nextGroup.variants[0]).id)
  }

  // Reset main gallery image to index 0 whenever selected variant changes
  useEffect(() => {
    setActiveImageIndex(0)
  }, [activeVariant?.id])

  const defaultParentImage = product.images[0] || '/product-ortho-mattress.jpg'
  const images = useMemo(
    () => getVariantGalleryImages(product, activeVariant),
    [product, activeVariant]
  )
  const highlights = product.keyHighlights ?? DEFAULT_HIGHLIGHTS
  const firmnessScore = product.firmnessScore ?? (product.category === 'mattresses' ? 8 : undefined)
  const firmnessLabel = product.firmnessLabel ?? product.subType
  const rating = product.rating ?? 4.8
  const reviewCount = product.reviewCount ?? 120

  const specifications: Record<string, string> = useMemo(() => {
    return {
      'Brand': product.brand,
      'Category': getCategoryLabel(product.category),
      'Type / Spec': product.subType,
      'Selected Dimensions': activeVariant?.dimensions ?? 'Standard',
      'Thickness / Option': activeVariant?.thickness ?? 'Standard',
      ...(product.specifications ?? {}),
    }
  }, [product, activeVariant])

  const relatedProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4)
  }, [product.id])

  const handleAddToCart = () => {
    if (!activeVariant) return
    addItem({
      productId: product.id,
      variantId: activeVariant.id,
      productName: product.name,
      brand: product.brand,
      sizeLabel: activeVariant.sizeLabel,
      dimensions: activeVariant.dimensions,
      thickness: activeVariant.thickness,
      price: activeVariant.price,
      quantity,
      image: getVariantPrimaryImage(product, activeVariant),
      fallbackImage: defaultParentImage,
      slug: product.slug,
    })
    setAddedNotice(true)
    setTimeout(() => setAddedNotice(false), 4000)
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-foreground pb-24 lg:pb-0">
      <Navbar />

      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        {/* ── Breadcrumbs ── */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-6 sm:mb-8 overflow-x-auto scrollbar-hide py-1">
          <Link href="/" className="hover:text-primary transition-colors shrink-0">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40" />
          <Link href="/shop" className="hover:text-primary transition-colors shrink-0">Shop</Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40" />
          <Link href={`/shop?category=${product.category}`} className="hover:text-primary transition-colors shrink-0">
            {getCategoryLabel(product.category)}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40" />
          <span className="shrink-0">{product.brand}</span>
          <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-40" />
          <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </nav>

        {/* ── Main Product Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-start">

          {/* ══════════════════════════════════════════════════════════════════
              LEFT COLUMN: Rich Media Showcase (7 Columns)
             ══════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-6 lg:sticky lg:top-24">
            {/* Primary Hero Image Viewport */}
            <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-muted border border-border shadow-sm group">
              <CoverImage
                src={images[activeImageIndex] || defaultParentImage}
                fallbackSrc={defaultParentImage}
                alt={`${product.name} — ${activeVariant?.sizeLabel ?? ''} ${activeVariant?.thickness ?? ''} view ${activeImageIndex + 1}`}
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="transition-all duration-500 ease-out group-hover:scale-105"
              />

              {/* Floating Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                <span className="px-3 py-1.5 rounded-full bg-deep-espresso/90 backdrop-blur-md text-cloud-dancer text-[11px] font-bold tracking-wider uppercase shadow-md">
                  {product.subType}
                </span>
                {product.category === 'mattresses' && (
                  <span className="px-3 py-1 rounded-full bg-primary/90 backdrop-blur-md text-primary-foreground text-[10px] font-bold tracking-wider uppercase shadow-sm">
                    10-Year Warranty
                  </span>
                )}
              </div>

              {/* Wishlist */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  aria-label="Save to Wishlist"
                  className="p-2.5 rounded-full bg-cloud-dancer/90 backdrop-blur-md text-deep-espresso hover:text-primary hover:bg-cloud-dancer transition-all shadow-sm"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-primary text-primary' : ''}`} />
                </button>
              </div>

              {/* Image Counter & Variant Indicator */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex justify-between items-center pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-cloud-dancer/85 backdrop-blur-md text-deep-espresso text-xs font-medium border border-border/40">
                  {product.brand}
                  {activeVariant ? ` · ${activeVariant.sizeLabel} (${activeVariant.thickness})` : ' Collection'}
                </span>
                <span className="text-[11px] text-cloud-dancer bg-deep-espresso/70 px-2.5 py-1 rounded-full backdrop-blur-md font-mono">
                  {activeImageIndex + 1} / {images.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className={`grid gap-2.5 sm:gap-4 ${images.length >= 5 ? 'grid-cols-4 sm:grid-cols-5' : 'grid-cols-4'}`}>
                {images.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-[4/3] rounded-xl overflow-hidden bg-muted border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-primary ring-2 ring-primary/20 scale-[0.98]'
                        : 'border-transparent hover:border-border opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <CoverImage
                      src={src}
                      fallbackSrc={defaultParentImage}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      sizes="120px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* ── Firmness & Ergonomic Feel Gauge (when applicable) ── */}
            {firmnessScore !== undefined && (
              <div className="mt-2 p-5 sm:p-6 rounded-2xl bg-muted/60 border border-border flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary" />
                      Sleep Ergonomics & Firmness Scale
                    </h2>
                    <p className="text-sm font-semibold text-foreground mt-0.5">
                      {firmnessLabel}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold font-heading text-primary">
                      {firmnessScore}
                    </span>
                    <span className="text-xs text-muted-foreground font-medium"> / 10</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="relative h-2.5 w-full bg-border rounded-full overflow-hidden flex">
                    <div className="w-[30%] bg-[#D4A5A5]/40" title="Plush/Soft (1-3)" />
                    <div className="w-[30%] bg-[#98A892]/50" title="Medium Balanced (4-6)" />
                    <div className="w-[20%] bg-primary/60" title="Semi-Orthopedic (7-8)" />
                    <div className="w-[20%] bg-primary" title="Full Orthopedic (9-10)" />
                    <div
                      className="absolute top-0 bottom-0 w-3 bg-deep-espresso border-2 border-cloud-dancer rounded-full -ml-1.5 shadow-md"
                      style={{ left: `${Math.min(97, Math.max(3, (firmnessScore / 10) * 100))}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-muted-foreground font-medium tracking-tight">
                    <span>Plush Soft</span>
                    <span>Medium</span>
                    <span>Semi-Ortho</span>
                    <span className="font-bold text-foreground">Full Ortho</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* ── Visual Construction Feature Pills ── */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {highlights.map((hl) => (
                <div key={hl.title} className="p-4 rounded-xl bg-cloud-dancer border border-border/80 flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 text-primary">
                    {hl.icon === 'shield' && <ShieldCheck className="w-4 h-4" />}
                    {hl.icon === 'flake' && <ThermometerSnowflake className="w-4 h-4" />}
                    {hl.icon === 'sparkle' && <Sparkles className="w-4 h-4" />}
                    {hl.icon === 'layers' && <Layers className="w-4 h-4" />}
                    <h3 className="text-xs font-bold text-foreground">{hl.title}</h3>
                  </div>
                  <p className="text-[11.5px] text-muted-foreground leading-relaxed">
                    {hl.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* ══════════════════════════════════════════════════════════════════
              RIGHT COLUMN: Buy Box & Product Customizer (5 Columns)
             ══════════════════════════════════════════════════════════════════ */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Brand Eyebrow & Variant ID */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
                {product.brand} Line
              </span>
              {activeVariant && (
                <span className="text-[11px] font-medium text-muted-foreground font-mono">
                  REF: {activeVariant.id.toUpperCase()}
                </span>
              )}
            </div>

            {/* Product Title & Sub-line */}
            <div>
              <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground tracking-tight leading-[1.15]">
                {product.name}
              </h1>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {product.tagline || product.description}
              </p>
            </div>

            {/* Star Rating & Stock */}
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(rating) ? 'fill-primary text-primary' : 'fill-muted text-muted-foreground/30'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-foreground">{rating}</span>
              <span className="text-xs text-muted-foreground">
                ({reviewCount} verified Nigerian sleepers)
              </span>
              <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <Check className="w-3 h-3" /> In Stock
              </span>
            </div>

            {/* Price Presentation */}
            <div className="p-4 sm:p-5 rounded-2xl bg-muted/40 border border-border flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-3 flex-wrap">
                <span className="text-3xl sm:text-4xl font-bold font-sans text-foreground tracking-tight">
                  {formatNaira(activeVariant?.price ?? startingPrice(product))}
                </span>
                {activeVariant && (
                  <span className="text-xs font-semibold text-primary">
                    {activeVariant.sizeLabel} · {activeVariant.thickness}
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                Genuine factory-sealed product. Free Lagos & Abuja dispatch on qualifying orders.
              </p>
            </div>

            {/* ── Dimension Selector (Size) ── */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase tracking-wider text-muted-foreground">
                  1. Select Size:
                </span>
                <span className="font-semibold text-foreground">
                  {activeSizeGroup?.dimensions}
                </span>
              </div>

              <div className={`grid gap-2.5 ${sizeGroups.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'}`}>
                {sizeGroups.map((group) => {
                  const isSelected = group.sizeLabel === activeSizeGroup?.sizeLabel
                  const minSizePrice = Math.min(...group.variants.map((v) => v.price))
                  return (
                    <button
                      key={group.sizeLabel}
                      onClick={() => handleSelectSize(group.sizeLabel)}
                      className={`relative p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-primary bg-primary/5 ring-1 ring-primary'
                          : 'border-border bg-cloud-dancer hover:border-foreground/40'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold text-foreground">
                          {group.sizeLabel}
                        </span>
                        <span className="block text-[11px] text-muted-foreground mt-0.5">
                          {group.dimensions}
                        </span>
                      </div>
                      <span className="block text-[11px] font-semibold text-primary mt-2">
                        {group.variants.length > 1 ? `From ${formatNaira(minSizePrice)}` : formatNaira(minSizePrice)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── Thickness / Option Selector ── */}
            {activeSizeGroup && activeSizeGroup.variants.length > 1 && (
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-muted-foreground">
                    2. Select Thickness / Option:
                  </span>
                  <span className="font-semibold text-foreground">
                    {activeVariant?.thickness}
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {activeSizeGroup.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant?.id
                    return (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariantId(variant.id)}
                        className={`relative py-3 px-2 rounded-xl border text-center transition-all ${
                          isSelected
                            ? 'border-primary bg-primary/5 ring-1 ring-primary'
                            : 'border-border bg-cloud-dancer hover:border-foreground/40'
                        }`}
                      >
                        <span className="block text-xs sm:text-sm font-bold text-foreground">
                          {variant.thickness}
                        </span>
                        <span className="block text-[10px] text-muted-foreground font-medium mt-0.5">
                          {formatNaira(variant.price)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* ── Quantity & Add to Cart Workflow ── */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                {/* Quantity Controller */}
                <div className="flex items-center border border-border rounded-xl bg-cloud-dancer p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-foreground font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Primary Add to Cart CTA */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 shadow-md hover:shadow-lg transition-all active:scale-[0.99]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart — {formatNaira((activeVariant?.price ?? 0) * quantity)}
                </button>
              </div>

              {/* Added Feedback Banner */}
              {addedNotice && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between gap-3 animate-[fadeIn_0.3s_ease]">
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                    Added {quantity}× {product.name} ({activeVariant?.sizeLabel})
                  </span>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={openDrawer}
                      className="underline hover:text-emerald-950 font-bold"
                    >
                      Cart
                    </button>
                    <Link href="/checkout" className="underline hover:text-emerald-950 font-bold">
                      Checkout
                    </Link>
                  </div>
                </div>
              )}

              {/* Direct WhatsApp Specialist CTA */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hello The Ife Bedding Co.! I am inquiring about the ${product.name} (${activeVariant?.dimensions}, ${activeVariant?.thickness}) priced at ${formatNaira(activeVariant?.price ?? 0)}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-deep-espresso hover:bg-[#25D366]/20 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                Ask a Sleep Consultant via WhatsApp (Custom Sizes / Delivery)
              </a>
            </div>

            {/* ── Reassurance Strip ── */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-border text-center">
              <div className="flex flex-col items-center gap-1 p-2">
                <Truck className="w-4 h-4 text-primary" />
                <span className="text-[11px] font-bold text-foreground">Nationwide</span>
                <span className="text-[10px] text-muted-foreground leading-tight">2–4 Day Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 border-x border-border">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span className="text-[11px] font-bold text-foreground">Genuine Brand</span>
                <span className="text-[10px] text-muted-foreground leading-tight">Factory Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-[11px] font-bold text-foreground">Showrooms</span>
                <span className="text-[10px] text-muted-foreground leading-tight">Lagos & Abuja</span>
              </div>
            </div>

            {/* ── Interactive Deep Details & Tabs ── */}
            <div className="space-y-4">
              <div className="flex border-b border-border">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                    activeTab === 'specs' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Specifications
                  {activeTab === 'specs' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('delivery')}
                  className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                    activeTab === 'delivery' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Shipping & Dispatch
                  {activeTab === 'delivery' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('warranty')}
                  className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                    activeTab === 'warranty' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Warranty & Care
                  {activeTab === 'warranty' && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                  )}
                </button>
              </div>

              <div className="text-xs text-muted-foreground leading-relaxed">
                {activeTab === 'specs' && (
                  <dl className="divide-y divide-border/60">
                    {Object.entries(specifications).map(([key, val]) => (
                      <div key={key} className="py-2.5 flex justify-between gap-4">
                        <dt className="font-medium text-foreground w-1/3 shrink-0">{key}</dt>
                        <dd className="text-right w-2/3">{val}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === 'delivery' && (
                  <div className="space-y-3 py-1">
                    <p>
                      {product.deliveryInfo ||
                        'Free dispatch within Lagos and Abuja on qualifying orders. Nationwide delivery takes 2 to 4 working days.'}
                    </p>
                    <div className="p-3 rounded-xl bg-cloud-dancer border border-border flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-foreground block">Same-Day / Next-Day Delivery:</span>
                        Available across Ikeja, Lekki, Victoria Island, Ikoyi, Surulere, and Central Abuja.
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'warranty' && (
                  <div className="space-y-3 py-1">
                    <p>{product.warrantyInfo || 'Covered by manufacturer defect warranty.'}</p>
                    <ul className="list-disc pl-4 space-y-1.5">
                      <li>Rotate head-to-toe every 3 months for uniform settling.</li>
                      <li>Pair with our waterproof Mackintosh protector to preserve cover hygiene.</li>
                      <li>Use on a solid platform or properly spaced slatted bed base.</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* ── Related Collection Upsell ── */}
        <section className="mt-16 sm:mt-24 pt-12 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                Curated Recommendations
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                Complete Your Sleep Sanctuary
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              Explore Full Catalog <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={productHref(item)}
                className="group rounded-2xl bg-cloud-dancer border border-border p-3 flex flex-col hover:border-primary/50 transition-all shadow-sm"
              >
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted mb-3">
                  <CoverImage
                    src={item.images[0] || '/product-ortho-mattress.jpg'}
                    alt={item.name}
                    sizes="250px"
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.badge && (
                    <span className="absolute top-2 left-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-deep-espresso text-cloud-dancer">
                      {item.badge.label}
                    </span>
                  )}
                </div>
                <h3 className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate">
                  {item.name}
                </h3>
                <span className="text-[11px] text-muted-foreground mt-0.5 truncate">
                  {item.brand} · {item.subType}
                </span>
                <span className="text-xs font-bold text-foreground mt-2">
                  {item.variants.length > 1 ? 'From ' : ''}{formatNaira(startingPrice(item))}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* ── Mobile Fixed Sticky Conversion Bar ── */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-cloud-dancer/95 backdrop-blur-md border-t border-border p-3 px-4 shadow-[0_-8px_24px_rgba(43,29,24,0.08)]">
        <div className="max-w-[500px] mx-auto flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-lg font-bold font-sans text-foreground leading-none">
              {formatNaira(activeVariant?.price ?? 0)}
            </span>
            <span className="text-[10px] text-primary font-semibold mt-1">
              {activeVariant?.sizeLabel} · {activeVariant?.thickness}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="flex-1 max-w-[240px] py-3 px-4 rounded-xl bg-primary text-primary-foreground font-semibold text-xs tracking-wide shadow-md flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
