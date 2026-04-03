import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, PRODUCTS } from '../constants';

type Props = {
  navigation: NativeStackNavigationProp<any>;
  route: RouteProp<{ params: { productId: string } }, 'params'>;
};

export default function ProductDetailScreen({ navigation, route }: Props) {
  const { productId } = route.params;
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>{product.title}</Text>
        <Text style={styles.heroSubtitle}>{product.description}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.priceSection}>
          <Text style={styles.price}>₹{product.price}</Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
          )}
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.sectionTitle}>What's Included</Text>
          {product.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <Text style={styles.featureIcon}>✓</Text>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        <View style={styles.howItWorks}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <View style={styles.steps}>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Sign Up</Text>
                <Text style={styles.stepDesc}>Create your free account</Text>
              </View>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Choose Plan</Text>
                <Text style={styles.stepDesc}>Select your desired service</Text>
              </View>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>Get Started</Text>
                <Text style={styles.stepDesc}>Our experts will guide you</Text>
              </View>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.ctaButton}>
          <Text style={styles.ctaButtonText}>Get Started Now</Text>
        </TouchableOpacity>

        <View style={styles.guarantee}>
          <Text style={styles.guaranteeIcon}>🛡️</Text>
          <Text style={styles.guaranteeTitle}>100% Satisfaction Guaranteed</Text>
          <Text style={styles.guaranteeText}>
            If you're not happy with the results, we'll work with you until you're satisfied.
          </Text>
        </View>
      </View>

      <View style={styles.faq}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {[
          'How long does it take?',
          'Do I get revisions?',
          'Is my data secure?',
          'What if I need help?'
        ].map((q, i) => (
          <View key={i} style={styles.faqItem}>
            <Text style={styles.faqQuestion}>{q}</Text>
            <Text style={styles.faqAnswer}>+</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 OutSpark</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.error,
  },
  hero: {
    backgroundColor: COLORS.primary,
    padding: 30,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    marginTop: 10,
    opacity: 0.9,
  },
  content: {
    padding: 20,
  },
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  originalPrice: {
    fontSize: 20,
    color: COLORS.lightText,
    textDecorationLine: 'line-through',
    marginLeft: 10,
  },
  featuresSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 16,
    color: COLORS.success,
    marginRight: 10,
  },
  featureText: {
    fontSize: 16,
    color: COLORS.text,
  },
  howItWorks: {
    marginBottom: 30,
  },
  steps: {
    marginTop: 10,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  stepDesc: {
    fontSize: 14,
    color: COLORS.lightText,
    marginTop: 2,
  },
  ctaButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  ctaButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  guarantee: {
    backgroundColor: COLORS.lightGray,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  guaranteeIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  guaranteeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 5,
  },
  guaranteeText: {
    fontSize: 14,
    color: COLORS.lightText,
    textAlign: 'center',
  },
  faq: {
    padding: 20,
    backgroundColor: COLORS.lightGray,
  },
  faqItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray,
  },
  faqQuestion: {
    fontSize: 16,
    color: COLORS.text,
    flex: 1,
  },
  faqAnswer: {
    fontSize: 20,
    color: COLORS.primary,
    marginLeft: 10,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
  },
  footerText: {
    color: '#fff',
    opacity: 0.8,
  },
});
