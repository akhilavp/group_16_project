
import java.net.*;
import java.io.*;

public class client {

    public static void main(String[] args) throws Exception {

        Socket s = new Socket("localhost", 8088);

        DataInputStream din = new DataInputStream(s.getInputStream());
        DataOutputStream dout = new DataOutputStream(s.getOutputStream());

        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        String str = "", str2="";

        while (!str.equals("stop")) {
           
           

            dout.writeUTF(str); // Send it to the server
            dout.flush(); // Ensure it's sent

            // Read the echoed message from the server
            String echo = din.readUTF();
            System.out.println("Echoed from server: " + echo);
        }

        din.close();
        dout.close();
        s.close();
    }
}