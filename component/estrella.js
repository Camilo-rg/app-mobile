import React from 'react'
import { Svg, Path, Polygon } from 'react-native-svg'

// Componente de estrella segmentada
const StarSegmented = ({ foundFragments }) => {
    return (
        <Svg height='155' width='155' viewBox='0 0 100 100'>
            {/* Contorno completo de la estrella */}
            <Polygon
                points='50,10 61,38 90,38 66,57 74,85 50,70 26,85 34,57 10,38 39,38'
                fill='none'
                stroke='black'
                strokeWidth='2'
            />

            {/* Cabeza (parte superior) */}
            <Polygon
                points='50,10 61,38 39,38'
                fill={foundFragments.includes('head') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />

            {/* Brazo izquierdo */}
            <Polygon
                points='39,38 10,38 34,57'
                fill={foundFragments.includes('left-arm') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />

            {/* Brazo derecho */}
            <Polygon
                points='61,38 90,38 66,57'
                fill={foundFragments.includes('right-arm') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />

            {/* Cuerpo (centro) */}
            <Polygon
                points='39,38 61,38 66,57 50, 70 34, 57'
                fill={foundFragments.includes('body') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />

            {/* Pierna izquierda */}
            <Polygon
                points='34,57 26,85 50,70'
                fill={foundFragments.includes('left-leg') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />

            {/* Pierna derecha */}
            <Polygon
                points='66,57 74,85 50,70'
                fill={foundFragments.includes('right-leg') ? 'yellow' : 'white'}
                stroke='black'
                strokeWidth='1'
            />
        </Svg>
    )
}

export default StarSegmented
