import 'package:flutter/material.dart';

class HalamanKuis extends StatefulWidget {
  const HalamanKuis({super.key});

  @override
  State<HalamanKuis> createState() => _HalamanKuisState();
}

class _HalamanKuisState extends State<HalamanKuis> {
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFEAF7D5),

      // ================= APPBAR SEPERTI GAMBAR =================
      appBar: AppBar(
        backgroundColor: const Color(0xFF8BC34A),
        elevation: 0,
        centerTitle: true,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.black),
          onPressed: () {
            Navigator.pop(context);
          },
        ),
        title: const Text(
          "Kuis Edukatif Ibu",
          style: TextStyle(
            color: Colors.black,
            fontWeight: FontWeight.w600,
          ),
        ),
      ),

      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(15),
          child: Container(
            width: double.infinity,
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  "Kuis yang tersedia",
                  style: TextStyle(
                    fontSize: 18,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFF386641),
                  ),
                ),

                const SizedBox(height: 15),

                _buildQuizItem("Apasaja Nutrisi penting untuk si kecil?"),
                _buildQuizItem("Pertumbuhan Tinggi dan Berat Ideal Si Kecil"),
                _buildQuizItem("Kenali Ciri Anak Kekurangan Gizi"),
                _buildQuizItem("Bagaimana Melatih Anak Agar Cepat Bicara?"),
                _buildQuizItem("Kenali Ciri Anak Lambat Berkembang"),
                _buildQuizItem("Bagaimana Melatih Anak Agar Cepat Berjalan?"),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildQuizItem(String title) {
    return InkWell(
      onTap: () {
        Navigator.pushNamed(context, '/kuisform');
      },
      borderRadius: BorderRadius.circular(10),
      child: Container(
        width: double.infinity,
        margin: const EdgeInsets.only(bottom: 10),
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 14),
        decoration: BoxDecoration(
          color: const Color(0xFFF1F1F1),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Text(
          title,
          style: const TextStyle(fontSize: 15),
        ),
      ),
    );
  }
}
