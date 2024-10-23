import { View, Text, FlatList, StyleSheet, ScrollView, Image } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useQuery } from '../hooks/useQuery'

const Products = () => {
    const [productsData, setProductsData] = useState([])
    const { data } = useQuery({ method: 'get', path: '/products' })

    //console.log('here: ', data)

    return (
        <View>
            <Text>Products</Text>
            <ScrollView>
                {data.map(res => (
                    <View key={res.id}>
                        <Text>{res.title}</Text>
                        <Image
                            style={{
                                width: 100,
                                height: 100,
                            }}
                            source={{ uri: res.image }}
                        ></Image>
                    </View>
                ))}
            </ScrollView>
        </View>
    )
}

export default Products
