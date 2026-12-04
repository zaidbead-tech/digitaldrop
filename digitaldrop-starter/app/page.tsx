
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus, Package, Settings, Store, ArrowRight,
  Trash2, X
} from "lucide-react";

type Shop = {
  id: number;
  name: string;
  description: string;
  products: number;
};

export default function Dashboard() {
  const [shops, setShops] = useState<Shop[]>([
    {
      id: 1,
      name: "My First Store",
      description: "Your digital products store",
      products: 0,
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [shopName, setShopName] = useState("");
  const [shopDescription, setShopDescription] = useState("");

  function createShop(e: React.FormEvent) {
    e.preventDefault();

    if (!shopName.trim()) return;

    setShops([
      ...shops,
      {
        id: Date.now(),
        name: shopName.trim(),
        description: shopDescription.trim(),
        products: 0,
      },
    ]);

    setShopName("");
    setShopDescription("");
    setShowForm(false);
  }

  function deleteShop(id: number) {
    if (!confirm("Delete this store?")) return;
    setShops(shops.filter((shop) => shop.id !== id));
  }

  return (
    <main className="dashboard-shell">
      <header className="dash-header">
        <Link className="brand" href="/">
          <span className="brand-mark">D</span>
          DigitalDrop
        </Link>
        <span className="status">PERSONAL WORKSPACE</span>
      </header>

      <div className="dash-layout">
        <aside className="sidebar">
          <div className="side-label">WORKSPACE</div>
          <a className="side-active">
            <Store size={17} /> My Stores
          </a>
          <a>
            <Package size={17} /> Products
          </a>
          <a>
            <Settings size={17} /> Settings
          </a>
          <div className="side-note">
            Manage all your digital stores from one dashboard.
          </div>
        </aside>

        <section className="dash-main">
          <div className="dash-title-row">
            <div>
              <div className="eyebrow">YOUR WORKSPACE</div>
              <h1>My Stores</h1>
              <p>Create and manage multiple digital product stores.</p>
            </div>

            <button
              className="primary-btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={17} /> Create Store
            </button>
          </div>

          {showForm && (
            <form className="notice" onSubmit={createShop}>
              <div className="dash-title-row">
                <h2>New Store</h2>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowForm(false)}
                >
                  <X size={16} /> Close
                </button>
              </div>

              <p>Enter your new store details.</p>

              <input
                required
                placeholder="Store name"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
              />

              <input
                placeholder="Store description"
                value={shopDescription}
                onChange={(e) => setShopDescription(e.target.value)}
              />

              <button className="primary-btn" type="submit">
                <Plus size={17} /> Create Store
              </button>
            </form>
          )}

          <div className="notice">
            <b>Your personal digital business</b>
            <p>
              Each store will have its own products, prices,
              files and purchase records.
            </p>
          </div>

          <div className="store-grid">
            {shops.map((shop) => (
              <div className="store-card" key={shop.id}>
                <div className="store-card-top">
                  <div className="empty-icon">
                    <Store size={24} />
                  </div>
                  <button
                    className="secondary-btn"
                    onClick={() => deleteShop(shop.id)}
                    title="Delete store"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <h2>{shop.name}</h2>
                <p>{shop.description || "Digital products store"}</p>

                <div className="store-stats">
                  <Package size={16} />
                  {shop.products} products
                </div>

                <button
                  className="secondary-btn"
                  onClick={() =>
                    alert("Store management will be connected next.")
                  }
                >
                  Open Store <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>

          <div className="checklist">
            <h3>Next integrations</h3>
            <div>Whop authentication <small>Pending</small></div>
            <div>Database and store saving <small>Pending</small></div>
            <div>Product uploads and storage <small>Pending</small></div>
            <div>Payment verification and downloads <small>Pending</small></div>
          </div>
        </section>
      </div>
    </main>
  );
}
