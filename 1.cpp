#include<iostream>
#include<iomanip>
using namespace std;
union fi {
    float f;
    int i;
};
void showInt(int obj) {
    cout <<"0x"<< hex << obj << endl;
}
void showFloat(float obj) {
    union fi u;
    u.f = obj;
    cout << "0x"<<hex << u.i << endl;
}

int main() {
    int x = 0xfffffff;

    int y = -0xfffffe8;

    float z = 10.1;

    float t = x;

    float tt = y;

    float sum = t + tt + z;

    showInt(x);
    showInt(y);
    showFloat(z);
    showFloat(t);
    showFloat(tt);
    showFloat(sum);
}