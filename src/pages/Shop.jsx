import React from 'react'
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
  Spinner,
} from "@material-tailwind/react";
import { useQuery } from '@tanstack/react-query';
import instance from '../axios';

const Shop = () => {
  // Загрузка товаров
  async function handleGet() {
    const { data } = await instance.get("/Schema");
    return data;
  }

  const { isLoading, error, data } = useQuery({
    queryKey: ["product"],
    queryFn: handleGet,
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Состояния загрузки и ошибки */}
        {isLoading && (
          <div className="flex items-center justify-center h-64">
            <Spinner color="blue" />
          </div>
        )}
        {error && (
          <Typography color="red" className="text-center py-10">
            Ошибка загрузки товаров
          </Typography>
        )}

        {/* Сетка карточек */}
        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {data.map((product) => (
              <Card
                key={product.id}
                className="
                  h-full flex flex-col justify-between
                  relative overflow-hidden rounded-xl
                  shadow-lg dark:shadow-black/40
                  transition-all duration-300 transform
                  hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-900/30
                  bg-gradient-to-br from-yellow-50 via-white to-pink-50
                  dark:bg-gray-800
                  cursor-pointer
                "
              >
                <CardHeader className="h-48 sm:h-56 bg-gray-100 dark:bg-gray-700">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </CardHeader>

                <CardBody className="flex-grow bg-white dark:bg-gray-800">
                  <Typography
                    variant="h5"
                    className="mb-2 font-semibold text-gray-900 dark:text-gray-100"
                  >
                    {product.title}
                  </Typography>
                  <Typography className="text-sm text-gray-700 dark:text-gray-400 mb-1 font-[600] text-[21px]">
                    {product.name}
                  </Typography>
                  <Typography className="text-sm text-gray-700 dark:text-gray-400 mb-4">
                    {product.desc || '\u00A0'}
                  </Typography>
                  <Typography className="font-semibold text-indigo-600 dark:text-indigo-400">
                    ${product.price}
                  </Typography>
                </CardBody>

                <CardFooter className="pt-0 flex justify-center bg-white dark:bg-gray-800">
                  <Button
                    size="sm"
                    variant="gradient"
                    color="red"
                    className="hover:scale-105 transition-transform duration-200"
                  >
                    Buy
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Shop;
