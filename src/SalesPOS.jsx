import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
const SalesPOS = () => {
  return (
    <div className="container mt-4">
      <h3 className="mb-3">Sales Invoice / POS</h3>

      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <label className="form-label">Customer</label>
          <div className="input-group">
            <select className="form-select">
              <option>Select Customer</option>
              <option>Customer Name 1</option>
              <option>Customer Name 2</option>
            </select>
            <button className="btn btn-outline-secondary">+ Quick Add</button>
          </div>
        </div>

        <div className="col-md-4 mb-2">
          <label className="form-label">Invoice Date</label>
          <input type="date" className="form-control" />
        </div>

        <div className="col-md-4 mb-2">
          <label className="form-label">Counter</label>
          <select className="form-select">
            <option>Main Counter</option>
            <option>POS-2</option>
          </select>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table-light">
            <tr>
              <th>Product</th>
              <th style={{ width: "150px" }}>Qty</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Tax %</th>
              <th>Line Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Product/Barcode"
                />
              </td>
              <td>
                <div className="d-flex align-items-center">
                  <button className="btn btn-sm btn-outline-secondary me-1">-</button>
                  <input
                    type="number"
                    className="form-control text-center"
                    style={{ maxWidth: "70px" }}
                  />
                  <button className="btn btn-sm btn-outline-secondary ms-1">+</button>
                </div>
              </td>
              <td>
                <input type="number" className="form-control" />
              </td>
              <td>
                <input type="number" className="form-control" />
              </td>
              <td>
                <input type="number" className="form-control" />
              </td>
              <td>0.00</td>
              <td>
                <button className="btn btn-success btn-sm">+</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="row mt-3">
        <div className="col-md-6 mb-2">
          <label className="form-label">Payment Mode</label>
          <select className="form-select">
            <option>Cash</option>
            <option>Card</option>
            <option>UPI</option>
            <option>Credit</option>
            <option>Mixed</option>
          </select>
        </div>

        <div className="col-md-6">
          <table className="table table-sm">
            <tbody>
              <tr>
                <th>Subtotal:</th>
                <td>0.00</td>
              </tr>
              <tr>
                <th>Discount:</th>
                <td>0.00</td>
              </tr>
              <tr>
                <th>Tax:</th>
                <td>0.00</td>
              </tr>
              <tr>
                <th>Grand Total:</th>
                <td>0.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-3">
        <button className="btn btn-outline-primary">Save & Print</button>
        <button className="btn btn-outline-success">Save & WhatsApp</button>
        <button className="btn btn-outline-warning">Hold Bill</button>
      </div>
    </div>
  );
};

export default SalesPOS;
