import React, { useState } from "react";
import "./ForecastTable.css";

const ForecastTable = () => {
  const [entriesPerPage, setEntriesPerPage] = useState("11");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [selectedImage, setSelectedImage] = useState(null); // State for selected image

  // Sample data with image URLs
  const data = [
    {
      customerCode: "1339",
      forecastNo: "99S0001",
      refitNo: "FFR99",
      itemCode: "SR6001D-503-29-801",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "12500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "29/11/2006 00:00:00",
      image: "https://atlas-content-cdn.pixelsquid.com/stock-images/screw-GqPBQk1-600.jpg"
    },
    {
      customerCode: "1339",
      forecastNo: "99S0002",
      refitNo: "FFR99",
      itemCode: "SR6001D-525-29-601",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "30000",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://atlas-content-cdn.pixelsquid.com/stock-images/screw-GqPBQk1-600.jpg"
    },
    {
      customerCode: "1339",
      forecastNo: "99S0003",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-29-077",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "29/11/2006 00:00:00",
      image: "https://atlas-content-cdn.pixelsquid.com/stock-images/screw-GqPBQk1-600.jpg"
    },
    {
      customerCode: "1339",
      forecastNo: "99S0004",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-29-076",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "25000",
      drb: "01/01/1903 00:00:00",
      dateClosed: "29/11/2006 00:00:00",
      image: "https://atlas-content-cdn.pixelsquid.com/stock-images/screw-GqPBQk1-600.jpg"
    },
    {
      customerCode: "1339",
      forecastNo: "99S0005",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-29-054",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "1/1/1903 12:00:00 AM",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0006",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-29-078",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0007",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-005",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0008",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-018",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
     {
      customerCode: "1339",
      forecastNo: "99S0008",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-018",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
    {
      customerCode: "1339",
      forecastNo: "99S0009",
      refitNo: "FFR99",
      itemCode: "SR6001D-501-27-014",
      forecastDate: "07/01/1999 00:00:00",
      qty50: "37500",
      drb: "01/01/1903 00:00:00",
      dateClosed: "14/06/2002 00:00:00",
      image: "https://via.placeholder.com/40x40/008080/FFFFFF?text="
    },
  ];

  // Sorting function
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Filter and sort data
  const filteredData = data.filter(item => 
    Object.values(item).some(val => 
      val.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return filteredData;
    
    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'ascending' ? 1 : -1;
      }
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const totalEntries = sortedData.length;
  const entriesShown = parseInt(entriesPerPage);
  const totalPages = Math.ceil(totalEntries / entriesShown);
  const startIndex = (currentPage - 1) * entriesShown;
  const paginatedData = sortedData.slice(startIndex, startIndex + entriesShown);

  // Handle page change
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Handle image click
  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  // Close image popup
  const closeImagePopup = () => {
    setSelectedImage(null);
  };

  // Extract item number from image URL
  const getItemNumber = (imageUrl) => {
    const match = imageUrl.match(/text=([^&]+)/);
    return match ? match[1] : "Item";
  };

  return (
    <div className="app-container">
      <div className="main-content-container">
        <div className="forecast-table-container">
          {/* Controls */}
          <div className="forecast-controls">
            <div className="entries-control">
              <span className="control-label">Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(e.target.value);
                  setCurrentPage(1);
                }}
                className="entries-select"
              >
                <option value="11">11</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </select>
              <span className="control-label">entries</span>
            </div>

            <div className="search-control">
              <span className="control-label">Search:</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="search-input"
                placeholder="Search..."
              />
            </div>
          </div>

          {/* Table */}
          <div className="table-wrapper">
            <table className="forecast-table">
              <thead>
                <tr className="table-header-row">
                  <th className="table-header-cell image-col">
                    Image
                  </th>
                  <th 
                    className="table-header-cell customer-code"
                    onClick={() => requestSort('customerCode')}
                  >
                    CustomerCode
                    <span className="sort-indicator">
                      {sortConfig.key === 'customerCode' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell forecast-no"
                    onClick={() => requestSort('forecastNo')}
                  >
                    ForecastNo
                    <span className="sort-indicator">
                      {sortConfig.key === 'forecastNo' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell refit-no"
                    onClick={() => requestSort('refitNo')}
                  >
                    RefitNo
                    <span className="sort-indicator">
                      {sortConfig.key === 'refitNo' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell item-code"
                    onClick={() => requestSort('itemCode')}
                  >
                    ItemCode
                    <span className="sort-indicator">
                      {sortConfig.key === 'itemCode' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell forecast-date"
                    onClick={() => requestSort('forecastDate')}
                  >
                    ForecastDate
                    <span className="sort-indicator">
                      {sortConfig.key === 'forecastDate' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell qty"
                    onClick={() => requestSort('qty50')}
                  >
                    Qty*50
                    <span className="sort-indicator">
                      {sortConfig.key === 'qty50' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell drb"
                    onClick={() => requestSort('drb')}
                  >
                    DRB
                    <span className="sort-indicator">
                      {sortConfig.key === 'drb' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                  <th 
                    className="table-header-cell date-closed"
                    onClick={() => requestSort('dateClosed')}
                  >
                    DateClosed
                    <span className="sort-indicator">
                      {sortConfig.key === 'dateClosed' 
                        ? (sortConfig.direction === 'ascending' ? '↑' : '↓') 
                        : '↕'}
                    </span>
                  </th>
                </tr>
              </thead>
            <tbody>
                {paginatedData.map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "table-row-even" : "table-row-odd"}>
                    <td className="table-cell image-col">
                      {/* Text link that shows Item 1, Item 2, etc. */}
                      <span 
                        className="item-text-link"
                        onClick={() => handleImageClick(row.image)}
                      >
                        Item {index + 1 + (currentPage - 1) * entriesShown}
                      </span>
                    </td>
                    <td className="table-cell customer-code">{row.customerCode}</td>
                    <td className="table-cell forecast-no">{row.forecastNo}</td>
                    <td className="table-cell refit-no">{row.refitNo}</td>
                    <td className="table-cell item-code">{row.itemCode}</td>
                    <td className="table-cell forecast-date">{row.forecastDate}</td>
                    <td className="table-cell qty">{row.qty50}</td>
                    <td className="table-cell drb">{row.drb}</td>
                    <td className="table-cell date-closed">{row.dateClosed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="table-footer">
            <div className="footer-info">
              Showing {startIndex + 1} to {Math.min(startIndex + entriesShown, totalEntries)} of {totalEntries} entries
            </div>

            <div className="pagination-controls">
              <button 
                className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`} 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              ))}

              <button 
                className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Popup */}
      {selectedImage && (
        <div className="image-popup-overlay" onClick={closeImagePopup}>
          <div className="image-popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-popup-btn" onClick={closeImagePopup}>×</button>
            <img src={selectedImage} alt="Item" className="popup-image" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ForecastTable;