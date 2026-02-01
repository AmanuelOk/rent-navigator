import { useSelector, useDispatch } from 'react-redux';
import { increment } from '../redux/sliceCounter';
import { getThunkRentalData } from './fetchData';
import { useEffect, useState, useRef } from 'react';
import { v4 as uuidv4 } from 'uuid'
import AgentChat from './agentChat';

export function Rent() {
  const { rentDetails, error, loading } = useSelector((state) => state.counter);
  const counterRef = useRef(null);
  const [pageNum, next] = useState({
    pageStart: 0,
    pageLimit: 10,
    pageNumber: 1,
    search: '5',
    address: '', 
  });
  const dispatch = useDispatch();

const focusSearch = ()=>{
  counterRef.current.value=''
}

  const paginate = (event) => {
    if (event.currentTarget.textContent === 'next') {
      next((prev) => {
        if (prev.pageStart + prev.pageLimit >= rentDetails.length - 1) {
          console.log(
            `limit: ${prev.pageStart + prev.pageLimit} and ${rentDetails.length}`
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
    dispatch(getThunkRentalData());
  }, [dispatch, pageNum.address]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!rentDetails || rentDetails.length === 0) return <p>No data</p>;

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
            gridColumn: 'span 4'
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
          <label htmlFor="Address">ticker</label>
          <select
            id="ticker"
            value={pageNum.address}
            onChange={handleTickerSelectOption}
          >
            <option value={'Oakland'}>Apple .INC</option>
            <option value={'Berkley'}>SAWS</option>
            <option value={'Alameda'}>EEMD</option>
            <option value={'SanLeandro'}>SAABF</option>
            <option value={'Sanfrancisco'}>AADI</option>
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
            gridColumn: 'span 4',
            display: 'flex',
            gap: '10px',
            justifyContent: 'center'
          }}
        >
          <button onClick={paginate}>next</button>
          <button onClick={paginate}>back</button>
          <button onClick={focusSearch}>clear</button>
        </div>
        <div style={{ display: 'flex', flexWrap:' wrap', gridColumn: 'span 3', margin: '10px', gap: '10px', alignItems: 'flex-end' }}>
    
              {rentDetails
                .slice(pageNum.pageStart, pageNum.pageStart + pageNum.pageLimit)
                .map((rent) => (
                 <div  style={{flex: 1, width: 'auto'}}>
                    <p>{rent.title}</p>
                    <img src={rent.image} alt='room'></img>
                    <p>{`Street: ${rent.address.street}  City: ${rent.address.city} State: ${rent.address.state} Zip: ${rent.address.zip}`}</p>
                    <p>{ `Bedrooms: ${rent.bedrooms}`}</p>
                 </div>
                ))}
        </div>
        <div style={{ diplay: 'flex', gridColumn: 'span 1'}}>
        <AgentChat></AgentChat>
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
