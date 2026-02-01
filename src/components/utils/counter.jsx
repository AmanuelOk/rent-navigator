import { useSelector, useDispatch } from 'react-redux';
import { increment } from '../redux/sliceCounter';
import { getThunkData } from './fetchData';
import { useEffect, useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid'

export function StockLive() {
  const { stocks, error, loading } = useSelector((state) => state.counter);
  const counterRef = useRef(null);
  const [pageNum, next] = useState({
    pageStart: 0,
    pageLimit: 10,
    pageNumber: 1,
    search: '5',
    ticker: 'AAPL'
  });
  const dispatch = useDispatch();
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Arial, sans-serif',
    border: '5px solid green',
    'background-color': '#ccc',
    'grid-column': 'span 4'
  };
  const tableHead = {
    'background-color': '#1f2937',
    color: '#ffffff'
  };
  const tableBody = {
    padding: '10px 12px',
    border: '1px solid #e5e7eb',
    'text-align': 'left',
    'white-space': 'nowrap'
  };
const focusSearch = ()=>{
  counterRef.current.value=''
}

  const paginate = (event) => {
    if (event.currentTarget.textContent === 'next') {
      next((prev) => {
        if (prev.pageStart + prev.pageLimit >= stocks.length - 1) {
          console.log(
            `limit: ${prev.pageStart + prev.pageLimit} and ${stocks.length}`
          );
          return prev;
        }
        return {
          ...prev,
          pageStart: prev.pageStart + prev.pageLimit,
          pageNumber: prev.pageNumber + 1
        };
      });
    } else if (event.currentTarget.textContent === 'back') {
      next((prev) => {
        if (prev.pageNumber <= 1) return prev;
        return {
          ...prev,
          pageStart: prev.pageStart - prev.pageLimit,
          pageNumber: prev.pageNumber - 1
        };
      });
    }
  };
  const handleSelectOption = (event) => {
    next((prev) => {
      console.log('Selected page:', event.target.value);
      if (event.target.id === 'batch')
        return { ...prev, pageLimit: parseInt(event.target.value) };
    });
  };
  const handleTickerSelectOption = (event) => {
    next((prev) => {
      console.log('Selected page:', prev.ticker);
      if (event.target.id === 'ticker')
        return { ...prev, ticker: event.target.value };
    });
  };
  const searchByName = (event) => {
    next((prev) => {
      return {
        ...prev,
        search: event.target.value
      };
    });
  };
  useEffect(() => {
    dispatch(getThunkData(pageNum.ticker));
  }, [dispatch, pageNum.ticker]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!stocks || stocks.length === 0) return <p>No data</p>;

  return (
    <>
      <div
        style={{
          display: 'grid',
          'grid-template-columns': 'repeat(4, 1fr)',
          'grid-template-rows': 'repeat(4, 1fr)',
          gridTemplateRows: '20px 20px 500px 20px',
          gap: '10px'
        }}
      >
        <div
          style={{
            'justify-content': 'center',
            display: 'flex',
            gap: '10px',
            margin: '20px, 0px, 20px, 0px',
            'grid-column': 'span 4'
          }}
        >
          <label htmlFor="batch">limit</label>
          <select
            id="batch"
            value={pageNum.pageLimit}
            onChange={handleSelectOption}
          >
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={25}>25</option>
            <option value={30}>30</option>
          </select>
          <label htmlFor="Ticker">ticker</label>
          <select
            id="ticker"
            value={pageNum.ticker}
            onChange={handleTickerSelectOption}
          >
            <option value={'AAPL'}>Apple .INC</option>
            <option value={'SAWS'}>SAWS</option>
            <option value={'EEMD'}>EEMD</option>
            <option value={'SAABF'}>SAABF</option>
            <option value={'AADI'}>AADI</option>
          </select>
          <input
            type="search"
            name="q"
            placeholder={pageNum.search}
            aria-label="Search"
            onChange={searchByName}
            ref={counterRef}
          />
        </div>
        <div
          style={{
            'grid-column': 'span 4',
            display: 'flex',
            gap: '10px',
            'justify-content': 'center'
          }}
        >
          <button onClick={paginate}>next</button>
          <button onClick={paginate}>back</button>
          <button onClick={focusSearch}>clear</button>
        </div>
        <div style={{ 'grid-column': 'span 4', margin: '10px' }}>
          <table style={tableStyle}>
            <thead style={tableHead}>
              <tr>
                {Object.keys(stocks[0]).map((key) => (
                  <th key={uuidv4()}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stocks
                .filter((x) => x?.salary > parseInt(pageNum.search))
                .slice(pageNum.pageStart, pageNum.pageStart + pageNum.pageLimit)
                .map((stock) => (
                  <tr key={stock.cik} style={tableBody}>
                    <td>{stock.cik}</td>
                    <td>{stock.symbol}</td>
                    <td>{stock.companyName}</td>
                    <td>{stock.filingDate}</td>
                    <td>{stock.acceptedDate}</td>
                    <td>{stock.nameAndPosition}</td>
                    <td>{stock.year}</td>
                    <td>{stock.salary}</td>
                    <td>{stock.bonus}</td>
                    <td>{stock.stockAward}</td>
                    <td>{stock.optionAward}</td>
                    <td>{stock.incentivePlanCompensation}</td>
                    <td>{stock.allOtherCompensation}</td>
                    <td>{stock.total}</td>
                    <td style={{padding: '10px'}}><a href={stock.link} target='window'>additional info</a></td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          'font-size': '14px',
          color: '#555'
        }}
      >
        {pageNum.pageNumber}: {pageNum.pageLimit}: {pageNum.pageStart}
      </div>
    </>
  );
}
