import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
const ViewMore = ({children, numberOfLines=2}) => {
    const [expanded, setExpanded] = useState(false);
    return (
        <View>
        <Text style={styles.text} numberOfLines={expanded ? undefined : numberOfLines}>
            {children}
        </Text>
        <TouchableOpacity onPress={() => setExpanded(!expanded)}>
            <Text style={styles.viewMoreText}>
            {expanded ? 'less' : 'more'}
            </Text>
        </TouchableOpacity>

        </View>

    );
    };
const styles = StyleSheet.create({
    text: {
        fontSize: 16,},
    viewMoreText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: 'grey',
        marginTop: 5,
    },
});

export default ViewMore;