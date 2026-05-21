<script setup lang="ts"></script>

<template>
  <div class="about-container">
    <div class="about-hero">
      <div class="about-content">
        <h1 class="title">Tentang <span>MENLY</span></h1>
        <p class="description">
          MENLY lahir dari visi sederhana: menghadirkan pakaian pria yang tidak hanya mengikuti
          tren, tetapi juga memberikan kenyamanan tanpa kompromi. Kami percaya bahwa setiap pria
          berhak tampil percaya diri dan berkelas di setiap kesempatan.
        </p>
        <p class="description">
          Sejak didirikan, kami fokus pada detail, kualitas bahan premium, dan potongan desain yang
          minimalis namun berkarakter. Kami terus berinovasi untuk menjadi destinasi utama fashion
          pria modern di Indonesia.
        </p>

        <div class="mission-vision">
          <div class="box">
            <h3>Visi Kami</h3>
            <p>
              Menjadi brand fashion pria terkemuka yang mendefinisikan standar gaya dan kualitas
              premium untuk generasi modern.
            </p>
          </div>
          <div class="box">
            <h3>Misi Kami</h3>
            <p>
              Menyediakan koleksi pakaian dengan desain eksklusif, material terbaik, dan pelayanan
              memuaskan bagi setiap pelanggan.
            </p>
          </div>
        </div>
      </div>

      <div class="about-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
          alt="MENLY Store"
        />  
      </div>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  min-height: 100vh;
  padding: 8rem 8rem 4rem;
  background-color: #fff;
}

.about-hero {
  display: flex;
  align-items: center;
  gap: 6rem;
  max-width: 1200px;
  margin: 0 auto;
}

.about-content {
  flex: 1;
}

.title {
  font-size: 3.5rem;
  font-weight: 900;
  color: #111;
  margin-bottom: 2rem;
  line-height: 1.2;
}

.title span {
  text-decoration: underline;
  text-decoration-color: #111;
  text-underline-offset: 6px;
}

.description {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.mission-vision {
  display: flex;
  gap: 2rem;
  margin-top: 3rem;
}

.box {
  background: #fdfdfd;
  padding: 2rem;
  border-radius: 15px;
  flex: 1;
  border-left: 4px solid #111;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.box:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
}

.box h3 {
  font-size: 1.3rem;
  font-weight: 800;
  color: #111;
  margin-bottom: 0.8rem;
}

.box p {
  font-size: 0.95rem;
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.about-image {
  flex: 1;
  position: relative;
  border-radius: 20px;
}

.about-image img {
  width: 100%;
  height: 550px;
  object-fit: cover;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.experience-badge {
  position: absolute;
  bottom: -2rem;
  left: -2rem;
  background: #111;
  color: #fff;
  padding: 2rem;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

.experience-badge .number {
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1;
}

.experience-badge .text {
  font-size: 1.1rem;
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: 1px;
}

/* Responsiveness */
@media (max-width: 1024px) {
  .about-container {
    padding: 6rem 4rem;
  }

  .about-hero {
    flex-direction: column;
    gap: 4rem;
  }

  .about-image img {
    height: 400px;
  }

  .experience-badge {
    bottom: -1.5rem;
    left: -1.5rem;
    padding: 1.5rem;
  }
}

@media (max-width: 768px) {
  .about-container {
    padding: 5rem 2rem;
  }

  .mission-vision {
    flex-direction: column;
  }
}
</style>
