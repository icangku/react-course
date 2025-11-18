import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import './HomePage.css'
import { ProductsGrid } from './ProductsGrid';
import { useSearchParams } from 'react-router';


export function HomePage({cart, loadCart}) {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');

  useEffect(() => {
    const getHomeData = async() => {
      const response = await axios.get(`/api/products${search ? `?search=${search}` : ''}`);
      setProducts(response.data)
    }

    getHomeData();
  }, [search])

  return (
    <> 
      <link rel="icon" type="image/png" href="home-favicon.png" />
      <title>E-Commerce Project</title>
      <Header cart={cart}/>
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  );
}