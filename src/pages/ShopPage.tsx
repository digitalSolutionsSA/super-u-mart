import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import ProductModal from "../components/ProductModal";
import { useStore } from "../context/StoreContext";
import { Product } from "../types";

function slugify(input: string) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ShopPage() {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [priceMax, setPriceMax] = useState(10000);
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [screenWidth, setScreenWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => {
      setScreenWidth(window.innerWidth);
      if (window.innerWidth > 900) {
        setFiltersOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = screenWidth <= 900;
  const isSmallMobile = screenWidth <= 560;

  const SHOP_CATEGORY_ORDER = useMemo(
    () => [
      "Kitchen and Home",
      "Tools & Hardware",
      "Electronics & Gaming",
      "Baby Kids & Toys",
      "Sports & Outdoor",
      "Car Accessories",
      "Bathroom & Accessories",
      "Gardening",
      "Lights & Solar",
      "Computers & Peripherals",
      "Cellphones & Tablets",
      "Cameras & Accessories",
      "Food",
    ],
    []
  );

  // One fixed icon per sidebar category, so every row looks the same
  // (icons stored on categories in the database are ignored here).
  const SHOP_CATEGORY_ICONS: Record<string, string> = {
    "Kitchen and Home": "🍳",
    "Tools & Hardware": "🛠️",
    "Electronics & Gaming": "🎮",
    "Baby Kids & Toys": "🧸",
    "Sports & Outdoor": "🏕️",
    "Car Accessories": "🚗",
    "Bathroom & Accessories": "🛁",
    "Gardening": "🏡",
    "Lights & Solar": "💡",
    "Computers & Peripherals": "💻",
    "Cellphones & Tablets": "📱",
    "Cameras & Accessories": "📷",
    "Food": "🍎",
  };

  const CATEGORY_ALIASES = useMemo(
    () => ({
      "kitchen-and-home": [
        "kitchen-and-home",
        "kitchen-home",
        "kitchen",
        "home",
        "kitchen-appliances",
        "kitchen-appliance",
        "kitchenappliances",
      ],
      "tools-and-hardware": [
        "tools-and-hardware",
        "tools-hardware",
        "tools",
        "hardware",
        "tool",
      ],
      "electronics-and-gaming": [
        "electronics-and-gaming",
        "electronics-gaming",
        "electronics",
        "gaming",
        "electronic-and-gaming",
      ],
      "baby-kids-and-toys": [
        "baby-kids-and-toys",
        "baby-kids-toys",
        "baby-kids-toy",
        "baby-toys",
        "kids-and-toys",
        "kids-toys",
        "toys",
        "toy",
      ],
      "sports-and-outdoor": [
        "sports-and-outdoor",
        "sports-outdoor",
        "sport-and-outdoor",
        "sport-outdoor",
        "sports",
        "outdoor",
      ],
      "car-accessories": [
        "car-accessories",
        "car-accessory",
        "automotive",
        "auto-accessories",
        "vehicle-accessories",
      ],
      "lights-and-solar": [
        "lights-and-solar",
        "lights-solar",
        "lighting-and-solar",
        "lighting-solar",
        "lights",
        "solar",
      ],
      "computers-and-peripherals": [
        "computers-and-peripherals",
        "computer-and-peripherals",
        "computers-peripherals",
        "computer-peripherals",
        "computers",
        "computer",
        "peripherals",
      ],
      "bathroom-and-accessories": [
        "bathroom-and-accessories",
        "bathroom-accessories",
        "bathroom-and-accessory",
        "bathroom",
        "accessories",
        "bathroom-&-accessories",
      ],
      "gardening": [
        "gardening",
        "garden",
        "gardens",
        "garden-tools",
        "garden-supplies",
      ],
      "cellphones-and-tablets": [
        "cellphones-and-tablets",
        "cellphone-and-tablets",
        "cellphones-tablets",
        "cellphone-tablets",
        "cellphones",
        "cellphone",
        "phones-and-tablets",
        "phones-tablets",
        "mobile-and-tablets",
        "mobiles-and-tablets",
      ],
      "cameras-and-accessories": [
        "cameras-and-accessories",
        "camera-and-accessories",
        "cameras-accessories",
        "camera-accessories",
        "camera",
        "cameras",
      ],
      "food": [
        "food",
        "foods",
        "groceries",
        "grocery",
        "food-and-groceries",
        "food-and-beverages",
        "snacks",
      ],
    }),
    []
  );

  const normalizeCategoryKey = (value: any) => {
    const key = slugify(String(value ?? ""));
    if (!key) return "";

    if (CATEGORY_ALIASES[key as keyof typeof CATEGORY_ALIASES]) return key;

    for (const [canonical, aliases] of Object.entries(CATEGORY_ALIASES)) {
      if (aliases.includes(key)) return canonical;
    }

    return key;
  };

  const getProductBarcode = (product: any) => {
    const possibleValues = [
      product?.barcode,
      product?.barcode_number,
      product?.barcodeNumber,
      product?.barCode,
      product?.ean,
      product?.upc,
      product?.code,
    ];

    const found = possibleValues.find(
      (value) => value !== null && value !== undefined && String(value).trim() !== ""
    );

    return found ? String(found).trim() : "";
  };

  const isCollectionOnlyProduct = (product: any) => {
    return Boolean(
      product?.collectionOnly === true ||
        product?.collection_only === true ||
        product?.collectiononly === true
    );
  };

  const allowedCategories = useMemo(() => {
    const byKey = new Map<string, any>();

    for (const c of (categories as any[]) || []) {
      const nameKey = normalizeCategoryKey(c?.name);
      const idKey = normalizeCategoryKey(c?.id);

      if (nameKey && !byKey.has(nameKey)) byKey.set(nameKey, c);
      if (idKey && !byKey.has(idKey)) byKey.set(idKey, c);
    }

    return SHOP_CATEGORY_ORDER.map((name) => {
      const key = normalizeCategoryKey(name);
      const found = byKey.get(key);

      if (found) {
        return {
          ...found,
          id: found?.id ?? key,
          name,
          icon: SHOP_CATEGORY_ICONS[name] ?? "•",
          key,
        };
      }

      return {
        id: key,
        name,
        icon: SHOP_CATEGORY_ICONS[name] ?? "•",
        key,
      };
    });
  }, [categories, SHOP_CATEGORY_ORDER]);

  const rawCategoryFilter = searchParams.get("category") || "";

  const categoryKey = useMemo(() => {
    return rawCategoryFilter ? normalizeCategoryKey(rawCategoryFilter) : "";
  }, [rawCategoryFilter]);

  useEffect(() => {
    setSearchQuery(searchParams.get("q") || "");
  }, [searchParams]);

  // Deep link from the product feed (/shop?product=<id>) opens that product.
  const productParam = searchParams.get("product") || "";
  useEffect(() => {
    if (!productParam) return;
    const match = products.find((p: any) => String(p.id) === productParam);
    if (match) setSelectedProduct(match);
  }, [productParam, products]);

  const closeProduct = () => {
    setSelectedProduct(null);
    if (productParam) {
      const next = new URLSearchParams(searchParams);
      next.delete("product");
      setSearchParams(next, { replace: true });
    }
  };

  const updateSearchParams = (nextCategoryKey: string, nextQuery: string) => {
    const next: Record<string, string> = {};

    if (nextCategoryKey) next.category = nextCategoryKey;
    if (nextQuery.trim()) next.q = nextQuery.trim();

    setSearchParams(next);
  };

  const setCategory = (catKey: string) => {
    updateSearchParams(normalizeCategoryKey(catKey), searchQuery);
    if (isMobile) setFiltersOpen(false);
  };

  const productMatchesCategory = (product: any, selectedKey: string) => {
    if (!selectedKey) return true;

    const rawValues = [
      product?.category,
      product?.categoryId,
      product?.category_id,
      product?.categoryName,
      product?.category_name,
      product?.categorySlug,
      product?.category_slug,
      product?.category?.id,
      product?.category?.name,
      product?.category?.slug,
    ];

    const normalizedValues = rawValues
      .flatMap((value) => {
        if (value == null) return [];
        if (Array.isArray(value)) return value;
        return [value];
      })
      .map((value) => normalizeCategoryKey(value))
      .filter(Boolean);

    return normalizedValues.includes(selectedKey);
  };

  const getProductPrice = (product: any) => {
    const directPrice = Number(product?.price ?? 0);
    if (Number.isFinite(directPrice) && directPrice > 0) return directPrice;

    const centsPrice = Number(product?.price_cents ?? 0);
    if (Number.isFinite(centsPrice) && centsPrice > 0) return centsPrice / 100;

    return 0;
  };

  const filtered = useMemo(() => {
    let list = Array.isArray(products) ? [...products] : [];
    list = list.filter(Boolean);

    if (categoryKey) {
      list = list.filter((p: any) => productMatchesCategory(p, categoryKey));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((p: any) => {
        const name = String(p?.name ?? "").toLowerCase();
        const desc = String(p?.description ?? "").toLowerCase();
        const barcode = getProductBarcode(p).toLowerCase();

        return name.includes(q) || desc.includes(q) || barcode.includes(q);
      });
    }

    list = list.filter((p: any) => getProductPrice(p) <= priceMax);

    if (sortBy === "price-asc") {
      list.sort((a: any, b: any) => getProductPrice(a) - getProductPrice(b));
    } else if (sortBy === "price-desc") {
      list.sort((a: any, b: any) => getProductPrice(b) - getProductPrice(a));
    } else if (sortBy === "name") {
      list.sort((a: any, b: any) =>
        String(a?.name ?? "").localeCompare(String(b?.name ?? ""))
      );
    } else if (sortBy === "stock") {
      list.sort((a: any, b: any) => Number(b?.stock ?? 0) - Number(a?.stock ?? 0));
    }

    return list;
  }, [products, categoryKey, searchQuery, priceMax, sortBy]);

  const activeCategoryName = useMemo(() => {
    if (!categoryKey) return "All Products";
    const found = allowedCategories.find((cat: any) => cat.key === categoryKey);
    return found?.name ?? "Products";
  }, [categoryKey, allowedCategories]);

  const filterPanel = (
    <div
      style={{
        background: "white",
        borderRadius: isMobile ? "0 18px 18px 0" : 12,
        border: "1px solid #e2e8f0",
        overflow: "hidden",
        position: isMobile ? "relative" : "sticky",
        top: isMobile ? "auto" : 120,
        width: isMobile ? (isSmallMobile ? "88%" : "82%") : "100%",
        maxWidth: isMobile ? 360 : "100%",
        height: isMobile ? "100vh" : "auto",
        overflowY: isMobile ? "auto" : "visible",
        boxShadow: isMobile ? "0 20px 60px rgba(0,0,0,0.35)" : "none",
      }}
    >
      <div
        style={{
          background: "#1a2e7a",
          padding: "14px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <SlidersHorizontal size={16} color="white" />
          <span style={{ color: "white", fontWeight: 700, fontSize: 14 }}>
            Filters
          </span>
        </div>

        {isMobile && (
          <button
            onClick={() => setFiltersOpen(false)}
            aria-label="Close filters"
            style={{
              border: "none",
              background: "rgba(255,255,255,0.12)",
              color: "white",
              width: 34,
              height: 34,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div style={{ padding: 18, borderBottom: "1px solid #f1f5f9" }}>
        <h4
          style={{
            margin: "0 0 12px",
            fontSize: 12,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 0.8,
            color: "#94a3b8",
          }}
        >
          Category
        </h4>

        <button
          onClick={() => setCategory("")}
          style={{
            display: "block",
            width: "100%",
            textAlign: "left",
            padding: "10px 12px",
            borderRadius: 8,
            border: "none",
            cursor: "pointer",
            marginBottom: 6,
            background: !categoryKey ? "#f97316" : "transparent",
            color: !categoryKey ? "white" : "#475569",
            fontWeight: !categoryKey ? 700 : 500,
            fontSize: 13,
          }}
        >
          All Products
        </button>

        {allowedCategories.map((cat: any) => {
          const active = categoryKey === cat.key;

          return (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                width: "100%",
                textAlign: "left",
                padding: "10px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                marginBottom: 6,
                background: active ? "#fff7ed" : "transparent",
                color: active ? "#f97316" : "#475569",
                fontWeight: active ? 700 : 500,
                fontSize: 13,
              }}
            >
              <span>{cat?.icon || "•"}</span>
              {cat?.name}
            </button>
          );
        })}
      </div>

      <div style={{ padding: 18 }}>
        <h4
          style={{
            margin: "0 0 12px",
            fontSize: 12,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: 0.8,
            color: "#94a3b8",
          }}
        >
          Max Price
        </h4>

        <input
          type="range"
          min={0}
          max={10000}
          step={50}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          style={{ width: "100%", accentColor: "#f97316" }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            color: "#64748b",
            marginTop: 4,
          }}
        >
          <span>R0</span>
          <span style={{ fontWeight: 700, color: "#f97316" }}>
            R{priceMax.toLocaleString()}
          </span>
        </div>

        {isMobile && (
          <button
            onClick={() => setFiltersOpen(false)}
            style={{
              marginTop: 16,
              width: "100%",
              background: "#f97316",
              color: "white",
              border: "none",
              borderRadius: 10,
              padding: "12px 16px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Apply Filters
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundImage:
          "linear-gradient(rgba(17, 29, 94, 0.82), rgba(17, 29, 94, 0.82)), url('/categories/warehouse-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: isMobile ? "scroll" : "fixed",
        fontFamily: "Barlow, sans-serif",
      }}
    >
      <Header
        onSearch={(q) => {
          setSearchQuery(q);
          updateSearchParams(categoryKey, q);
        }}
      />

      <div
        style={{
          maxWidth: 1300,
          margin: "0 auto",
          padding: isMobile ? "20px 12px" : "32px 24px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "240px 1fr",
          gap: isMobile ? 16 : 28,
          flex: 1,
          boxSizing: "border-box",
        }}
      >
        {!isMobile && <aside>{filterPanel}</aside>}

        <main style={{ minWidth: 0 }}>
          {isMobile && (
            <button
              onClick={() => setFiltersOpen(true)}
              style={{
                marginBottom: 14,
                background: "#f97316",
                color: "white",
                border: "none",
                borderRadius: 10,
                padding: "10px 14px",
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
              }}
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: isMobile ? "stretch" : "center",
              marginBottom: 20,
              gap: 16,
              flexWrap: "wrap",
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontWeight: 800,
                  fontSize: isMobile ? 24 : 28,
                  color: "#ffffff",
                  lineHeight: 1.05,
                }}
              >
                {activeCategoryName}
              </h1>

              <p style={{ margin: "4px 0 0", color: "#e2e8f0", fontSize: 13 }}>
                {filtered.length} products found
              </p>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid #e2e8f0",
                fontSize: 13,
                fontFamily: "Barlow, sans-serif",
                color: "#475569",
                cursor: "pointer",
                minWidth: isMobile ? "100%" : 150,
                width: isMobile ? "100%" : "auto",
                background: "#ffffff",
                boxSizing: "border-box",
              }}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
              <option value="stock">Most in Stock</option>
            </select>
          </div>

          <div style={{ marginBottom: 20 }}>
            <input
              value={searchQuery}
              onChange={(e) => {
                const next = e.target.value;
                setSearchQuery(next);
                updateSearchParams(categoryKey, next);
              }}
              placeholder="Search products by name, barcode, or description..."
              style={{
                width: "100%",
                padding: isMobile ? "13px 14px" : "12px 16px",
                borderRadius: 8,
                border: "2px solid #e2e8f0",
                fontSize: 14,
                fontFamily: "Barlow, sans-serif",
                outline: "none",
                boxSizing: "border-box",
                transition: "border-color 0.2s",
                background: "#ffffff",
              }}
              onFocus={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "#f97316";
              }}
              onBlur={(e) => {
                (e.target as HTMLInputElement).style.borderColor = "#e2e8f0";
              }}
            />
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#e2e8f0" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontFamily: "Barlow, sans-serif", color: "#ffffff" }}>
                No products found
              </h3>
              <p>Try changing your filters or search query.</p>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isSmallMobile
                  ? "1fr"
                  : isMobile
                  ? "repeat(2, minmax(0, 1fr))"
                  : "repeat(auto-fill, minmax(250px, 1fr))",
                gap: isMobile ? 14 : 20,
                alignItems: "stretch",
              }}
            >
              {filtered.map((product: any, index: number) => {
                if (!product) return null;

                const barcode = getProductBarcode(product);
                const collectionOnly = isCollectionOnlyProduct(product);

                return (
                  <ProductCard
                    key={product.id ?? barcode ?? index}
                    product={{
                      ...product,
                      sku: barcode || "",
                      collectionOnly,
                    }}
                    onView={setSelectedProduct}
                  />
                );
              })}
            </div>
          )}
        </main>
      </div>

      {isMobile && filtersOpen && (
        <div
          onClick={() => setFiltersOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 300,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              height: "100%",
              display: "flex",
            }}
          >
            {filterPanel}
          </div>
        </div>
      )}

      <Footer />

      {selectedProduct && (
        <ProductModal
          product={{
            ...selectedProduct,
            collectionOnly: isCollectionOnlyProduct(selectedProduct),
          }}
          onClose={closeProduct}
        />
      )}
    </div>
  );
}