import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import TextBigQuestion from './TextBigQuestion';

const WizardBudgetType = ({
  setBudgetType,
}: {
  setBudgetType(type: 'normal' | 'clean'): void;
}) => {
  const handleSelect = (type: 'normal' | 'clean') => {
    setBudgetType(type);
  };

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <TextBigQuestion>Qual o tipo de orçamento?</TextBigQuestion>
      <View style={{padding: 10, width: '100%', marginTop: 20}}>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            backgroundColor: '#3989c6',
            borderRadius: 8,
            marginBottom: 15,
          }}
          onPress={() => handleSelect('normal')}>
          <Text style={{fontSize: 18, color: 'white', fontWeight: '600'}}>
            ORÇAMENTO NORMAL
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            backgroundColor: '#88aa88',
            borderRadius: 8,
          }}
          onPress={() => handleSelect('clean')}>
          <Text style={{fontSize: 18, color: 'white', fontWeight: '600'}}>
            ORÇAMENTO ASSISTENCIA
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WizardBudgetType;
