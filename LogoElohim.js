import * as React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Text as SvgText } from 'react-native-svg';

export default function LogoElohim() {
    return (
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={72} height={72} viewBox="0 0 72 72">
                <Circle cx={36} cy={36} r={33} stroke="#f8bf2c" strokeWidth={6} fill="#fff" />
                <SvgText
                    x="36"
                    y="40"
                    textAnchor="middle"
                    fill="#f8bf2c"
                    fontSize="20"
                    fontWeight="bold"
                    fontFamily="Arial Black, Arial, sans-serif"
                >
                    Elohim
                </SvgText>
                <SvgText
                    x="36"
                    y="54"
                    textAnchor="middle"
                    fill="#333"
                    fontSize="9"
                    fontFamily="Arial, sans-serif"
                >
                    Ministério
                </SvgText>
            </Svg>
        </View>
    );
}
