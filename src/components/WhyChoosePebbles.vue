
<template>
  <section class="why-pebbles">
    <h2>Why Choose Pebbles?</h2>
    <p class="section-subtitle">
      Fashion that makes every moment special.
    </p>

    <div class="benefits">
      <div class="benefit-card">
        <span class="benefit-icon">✦</span>
        <h3>Quality Products</h3>
        <p>Discover carefully selected fashion products made for you.</p>
      </div>

      <div class="benefit-card">
        <span class="benefit-icon">♡</span>
        <h3>Easy Shopping</h3>
        <p>Enjoy a simple and convenient shopping experience.</p>
      </div>

      <div class="benefit-card">
        <span class="benefit-icon">✓</span>
        <h3>Customer Satisfaction</h3>
        <p>Your shopping experience and happiness matter to us.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.why-pebbles {
  padding: 55px 25px;
  background: #f8f3ef;
  text-align: center;
}

.why-pebbles h2 {
  color: #333;
  font-size: 32px;
  margin-bottom: 10px;
}

.section-subtitle {
  color: #777;
  margin-bottom: 35px;
}

.benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  max-width: 1050px;
  margin: 0 auto;
}

.benefit-card {
  background: white;
  padding: 30px 20px;
  border-radius: 10px;
}

.benefit-icon {
  font-size: 35px;
  color: #a47762;
}

.benefit-card h3 {
  color: #333;
  margin: 15px 0 10px;
}

.benefit-card p {
  color: #777;
  font-size: 15px;
  line-height: 1.6;
}

@media (max-width: 700px) {
  .benefits {
    grid-template-columns: 1fr;
  }
}
</style>
