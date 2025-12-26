package HOMEASSIGNMENTS;

import java.util.Scanner;

public class HA1 {

	public static void main(String[] args) {
		// TODO Auto-generated method stub
Scanner ab=new Scanner(System.in);
System.out.println("id no: is 2500032221");
char g;
do {
System.out.println("enter 1 for celcius to fahrenheit conversion:");
System.out.println("enter 2 for celcius to kelvin conversion:");
System.out.println("enter 3 for fahrenheit to celcius conversion:");
System.out.println("enter 4 for fahrenheit to ke lvin conversion:");
System.out.println("enter 5 for kelvin to celcius conversion:");
System.out.println("enter 6 for kelvin to fahrenheit conversion:");
System.out.print("enter case number:-");

int a=ab.nextInt();
System.out.println("enter value to convert:");
double b=ab.nextDouble();
double c,k,f;

switch(a){
	case 1:
		f=(b+32)*9/5 ;
		System.out.println("celcius to fahrenheit conversion is : "+f);
	break;
	case 2:
		k=b+273.15;
		System.out.println("celcius to kelvin conversion is : "+k);
	break;
	case 3:
		c=(5.0/9)*(b-32);
		System.out.println("fahrenheit to celcius conversion is : "+c);
	break;
	case 4:
		k=(5.0/9)*(b-32)+273.15;
		System.out.println("fahrenheit to kelvin conversion is : "+k);
	break;
	case 5:
		c=b-273.15;
		System.out.println("kelvin to celcius conversion is : "+c);
	break;
	case 6:
		f=(9.0/5)*(b-273.15)+32;
		System.out.println("kelvin to fahrenheit conversion is : "+f);
	break;

default: System.out.println("enter default 1-6 value for operation");

}
System.out.println("\n**********************\n");
System.out.println("do you want to continue yes or no?");
g=ab.next().charAt(0);
}
while(g =='y'||g =='Y');
ab.close();
	}	
		
	}
