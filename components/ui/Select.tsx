import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

interface SelectProps {
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const Select: React.FC<SelectProps> = ({ options, selectedValue, onSelect }) => {
  return (
    <View style={{ borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 5 }}>
      {options.map((option, index) => (
        <TouchableOpacity key={index} onPress={() => onSelect(option)}>
          <Text style={{ padding: 5, color: selectedValue === option ? "blue" : "black" }}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default Select;
