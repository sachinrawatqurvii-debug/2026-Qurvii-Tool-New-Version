import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaSearch,
  FaBoxes,
  FaWarehouse,
  FaShopify,
  FaShoppingBag,
  FaUserCircle,
  FaTruck,
  FaTag,
  FaIndustry,
  FaCut,
  FaStore,
  FaEye,
  FaBook,
  FaBars,
  FaTimes,
  FaChevronRight
} from "react-icons/fa";
import { ImQrcode } from "react-icons/im";

// Categorized tools data
const categorizedTools = {
  Processing: [
    {
      header: "Product Finder",
      url: "https://whatisproduct.netlify.app/",
      icon: <FaSearch />,
      description: "Advanced product search and discovery tool"
    },
    {
      header: "Shopify OMS",
      url: "https://shopifyoms.netlify.app/",
      icon: <FaShopify />,
      description: "Order management system for Shopify"
    },
    {
      header: "ShoppersStop Picklist",
      url: "https://sspicklist.netlify.app/",
      icon: <FaShoppingBag />,
      description: "Picklist generation for ShoppersStop"
    },
    {
      header: "Picklist with RackSpaces",
      url: "https://picklistwithrackspace.netlify.app/",
      icon: <FaUserCircle />,
      description: "Rackspace integrated picklist system"
    },
    {
      header: "MRP TAG WITH QR CODE",
      url: "https://mrptag.netlify.app/",
      icon: <FaTag />,
      description: "QR code enabled MRP tagging system"
    },
    {
      header: "RackSpace Finder",
      url: "https://rackspaceupdater.netlify.app/",
      icon: <FaWarehouse />,
      description: "Warehouse rackspace management"
    },
    {
      header: "Scan Clone",
      url: "https://scanclone.netlify.app/",
      icon: <ImQrcode />,
      description: "QR code scanning and cloning"
    },
    {
      header: "Pakcing With Tracking",
      url: "https://packingwithtracking.netlify.app/",
      icon: <FaWarehouse />,
      description: "Packing with tracking integration"
    },
  ],
  Inventory: [
    {
      header: "New Inventory management",
      url: "https://qurviiinventory.netlify.app/",
      icon: <FaBoxes />,
      description: "Modern inventory management solution"
    },
    {
      header: "OMS INVENTORY",
      url: "https://orderidmapping.netlify.app/",
      icon: <FaBoxes />,
      description: "Order management system inventory"
    },
    {
      header: "Zero Inventory",
      url: "https://zeroinventory.netlify.app",
      icon: <FaBoxes />,
      description: "Zero-based inventory tracking"
    },
    {
      header: "Raw Material Inventory",
      url: "https://fabricpro.netlify.app",
      icon: <FaBoxes />,
      description: "Raw material stock management"
    },
    {
      header: "RETURN INVENTORY STOCK",
      url: "https://scanreturn.netlify.app/",
      icon: <FaBoxes />,
      description: "Return inventory processing"
    },
  ],
  Store: [
    {
      header: "Cutting List Generator",
      url: "https://cuttinglist.netlify.app",
      icon: <FaCut />,
      description: "Generate optimized cutting lists"
    },
    {
      header: "Product Finder",
      url: "https://whatisproduct.netlify.app/",
      icon: <FaSearch />,
      description: "Advanced product search and discovery tool"
    },
    {
      header: "QrCode Generator",
      url: "https://sachinrawat6.github.io/QrCode/",
      icon: <ImQrcode />,
      description: "QR code generation tool"
    }
  ],
  Monitoring: [
    {
      header: "Qurvii Discount",
      url: "https://qurviidiscount.netlify.app",
      icon: <FaWarehouse />,
      description: "Discount monitoring and management"
    },
    {
      header: "Shopify Order Tracker",
      url: "https://qurviitrack.netlify.app/",
      icon: <FaTruck />,
      description: "Real-time order tracking"
    },
    {
      header: "Employee Dashboard",
      url: "https://qurviidash.netlify.app/",
      icon: <FaUserCircle />,
      description: "Employee performance monitoring"
    },
    {
      header: "PRODUCT SEARCHER ADMIN DASHBOARD",
      url: "https://iadminpanel.netlify.app/",
      icon: <FaUserCircle />,
      description: "Admin dashboard for product search"
    }
  ],
  Cataloging: [
    {
      header: "Stylewise",
      url: "https://stylewise.netlify.app/",
      icon: <FaWarehouse />,
      description: "Style-based catalog management"
    },
  ]
};

const categoryIcons = {
  Processing: <FaIndustry className="text-xl" />,
  Inventory: <FaBoxes className="text-xl" />,
  Store: <FaStore className="text-xl" />,
  Monitoring: <FaEye className="text-xl" />,
  Cataloging: <FaBook className="text-xl" />
};

const categoryColors = {
  Processing: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-700",
    hover: "hover:border-blue-300",
    active: "bg-blue-100 border-blue-300"
  },
  Inventory: {
    bg: "bg-green-50",
    border: "border-green-200",
    text: "text-green-700",
    hover: "hover:border-green-300",
    active: "bg-green-100 border-green-300"
  },
  Store: {
    bg: "bg-purple-50",
    border: "border-purple-200",
    text: "text-purple-700",
    hover: "hover:border-purple-300",
    active: "bg-purple-100 border-purple-300"
  },
  Monitoring: {
    bg: "bg-red-50",
    border: "border-red-200",
    text: "text-red-700",
    hover: "hover:border-red-300",
    active: "bg-red-100 border-red-300"
  },
  Cataloging: {
    bg: "bg-orange-50",
    border: "border-orange-200",
    text: "text-orange-700",
    hover: "hover:border-orange-300",
    active: "bg-orange-100 border-orange-300"
  }
};

const Tools = () => {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState("Processing");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const totalTools = Object.values(categorizedTools).flat().length;

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const CategorySidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-80 bg-white shadow-xs transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:inset-0 lg:h-[80vh] lg:sticky lg:top-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900">Categories</h2>
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <FaTimes className="text-gray-500 text-lg" />
        </button>
      </div>

      {/* Category List - Scrollable */}
      <div className="h-[calc(100vh-200px)] overflow-y-auto py-4">
        <div className="px-6 space-y-2">
          {Object.keys(categorizedTools).map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 ${activeCategory === category
                ? `${categoryColors[category].border} ${categoryColors[category].active} shadow-md`
                : `${categoryColors[category].border} ${categoryColors[category].bg} ${categoryColors[category].hover}`
                }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg ${activeCategory === category ? 'bg-white shadow-sm' : categoryColors[category].bg
                  }`}>
                  {categoryIcons[category]}
                </div>
                <div className="text-left">
                  <h3 className={`font-semibold ${activeCategory === category ? categoryColors[category].text : 'text-gray-700'
                    }`}>
                    {category}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {categorizedTools[category].length} tools
                  </p>
                </div>
              </div>
              {activeCategory === category && (
                <FaChevronRight className={`${categoryColors[category].text} text-sm`} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Sidebar Footer - Fixed at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200 bg-gray-50">
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-700">{totalTools} Total Tools</p>
          <p className="text-xs text-gray-500 mt-1">Across all categories</p>
        </div>
      </div>
    </div>
  );

  const ActiveCategoryContent = () => {
    const tools = categorizedTools[activeCategory];

    return (
      <div className="flex-1 min-h-screen">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between mb-6 p-4 bg-white rounded-2xl shadow-sm border border-gray-200">
          <button
            onClick={toggleSidebar}
            className="flex items-center space-x-3 p-3 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
          >
            <FaBars className="text-lg" />
            <span className="font-semibold">Categories</span>
          </button>
          <div className="text-right">
            <h2 className="text-xl font-bold text-gray-900">{activeCategory}</h2>
            <p className="text-sm text-gray-500">{tools.length} tools</p>
          </div>
        </div>

        {/* Category Header */}
        <div className="hidden lg:flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className={`p-4 rounded-2xl ${categoryColors[activeCategory].bg}`}>
              {categoryIcons[activeCategory]}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900">{activeCategory}</h1>
              <p className="text-gray-500 mt-2 text-lg">
                {tools.length} tool{tools.length !== 1 ? 's' : ''} available in this category
              </p>
            </div>
          </div>
          <div className={`px-6 py-3 rounded-2xl ${categoryColors[activeCategory].bg} ${categoryColors[activeCategory].text}`}>
            <span className="font-semibold">Active Category</span>
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tools.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative bg-white p-6 rounded-2xl shadow-sm border-2 ${categoryColors[activeCategory].border} ${categoryColors[activeCategory].hover} transition-all duration-300 hover:shadow-xl hover:scale-105`}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${categoryColors[activeCategory].bg} text-gray-700 group-hover:scale-110 transition-transform duration-200`}>
                    <span className="text-xl">{item.icon}</span>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[activeCategory].bg} ${categoryColors[activeCategory].text}`}>
                    {activeCategory}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors duration-200 line-clamp-2">
                  {item.header}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* URL */}
                <p className="text-xs text-gray-400 font-mono truncate">
                  {item.url.replace(/^https?:\/\//, '').split('/')[0]}
                </p>

                {/* CTA */}
                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-sm font-medium ${categoryColors[activeCategory].text} group-hover:underline`}>
                    Open Tool
                  </span>
                  <svg
                    className={`w-4 h-4 ${categoryColors[activeCategory].text} transform group-hover:translate-x-1 transition-transform duration-200`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Empty State */}
        {tools.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gray-100 flex items-center justify-center">
              <FaBoxes className="text-3xl text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No tools available</h3>
            <p className="text-gray-500">There are no tools in this category yet.</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-[90vh] bg-gradient-to-br from-gray-50 to-blue-50 overflow-scroll">
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 gap-6 flex">
        {/* Back Button */}
        <div className="mb-8">
          {location.pathname !== "/" && (
            <Link
              to="/"
              className="inline-flex items-center px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 hover:shadow-md transition-all duration-200"
            >
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
          )}
        </div>

        {/* Main Header */}
        <div className="text-center mb-12 ">



          <h1 className="text-3xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Qurvii Pulse Tools
          </h1>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full mb-6"></div>
          <CategorySidebar />

          {/* <div className="mt-6 inline-flex items-center px-8 py-4 bg-white rounded-2xl shadow-sm border border-gray-200">
            <span className="text-lg font-semibold text-gray-700">
              {totalTools} Products across {Object.keys(categorizedTools).length} Categories
            </span>
          </div> */}
        </div>

        {/* Main Content with Sidebar */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Now fixed height on desktop */}
          {/* <div className="lg:w-80 lg:flex-shrink-0">
            <CategorySidebar />
          </div> */}

          {/* Active Category Content */}
          <ActiveCategoryContent />
        </div>


      </div>
    </div>
  );
};

export default Tools;