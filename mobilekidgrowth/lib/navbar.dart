import 'package:flutter/material.dart';

class CustomNavbar extends StatelessWidget {
  final int currentIndex;
  final ValueChanged<int> onTap;

  const CustomNavbar({
    super.key,
    required this.currentIndex,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return BottomNavigationBar(
      currentIndex: currentIndex,
      onTap: onTap,
      type: BottomNavigationBarType.fixed,

      backgroundColor: Colors.white,
      selectedItemColor: const Color(0xFF4CAF50),
      unselectedItemColor: Colors.grey,

      items: const [
        BottomNavigationBarItem(
          icon: Icon(Icons.home),
          label: "Beranda",
        ),
        BottomNavigationBarItem(
          icon: Icon(Icons.insert_chart),
          label: "Cek Tumbuh Kembang",
        ),

        // ====== DIGANTI DARI IMUNISASI KE KUIS ======
        BottomNavigationBarItem(
          icon: Icon(Icons.quiz),
          label: "Kuis",
        ),

        BottomNavigationBarItem(
          icon: Icon(Icons.accessibility_new),
          label: "Aktivitas",
        ),
      ],
    );
  }
}
